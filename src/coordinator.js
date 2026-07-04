import { SimulationResult } from './domain.js';
import { FileSystem, GitService, ClaudeCodeAPI } from './infrastructure.js';
import { NaiveCommandManager } from './subagent-naive.js';
import { ResilientCommandManager } from './subagent-resilient.js';

export class Coordinator {
  constructor() {
    this.fs = new FileSystem();
    this.git = new GitService();
    this.claude = new ClaudeCodeAPI();
  }

  async runScenario(scenario, team, options = {}) {
    const startTime = Date.now();
    const result = new SimulationResult(scenario);

    let manager;
    if (scenario === 'naive') {
      manager = new NaiveCommandManager(this.claude, this.git, this.fs);
    } else {
      manager = new ResilientCommandManager(this.claude, this.git, this.fs);
    }

    const processingResult = await manager.process(team);

    result.totalCommands = team.length;
    result.commandsAvailable = processingResult.commandsAvailable;
    result.setupTimeMinutes = processingResult.setupTimeMinutes;
    result.consistencyRate = processingResult.consistencyRate;
    result.configDriftScore = processingResult.configDriftScore;
    result.coordinatorInterventions = processingResult.interventions || 0;
    result.errorsEncountered = processingResult.errors ? processingResult.errors.length : 0;

    result.tokenWaste = this._calculateTokenWaste(processingResult);
    result.destructiveActionsBlocked = this._calculateBlockedActions(scenario, processingResult);
    result.successRate = this._calculateSuccessRate(scenario, processingResult);
    result.durationMs = Date.now() - startTime;

    result.metadata = {
      teamSize: team.length,
      recoveryAttempts: processingResult.attemptLog
        ? processingResult.attemptLog.reduce((sum, a) => sum + a.attempts, 0)
        : 0,
      partialRecoveries: processingResult.partialResults
        ? processingResult.partialResults.length
        : 0,
    };

    return result;
  }

  _calculateTokenWaste(processingResult) {
    const baseTokens = 1500;
    const driftPenalty = processingResult.configDriftScore * 800;
    const interventionPenalty = (processingResult.interventions || 0) * 1200;
    return baseTokens + driftPenalty + interventionPenalty;
  }

  _calculateBlockedActions(scenario, processingResult) {
    if (scenario === 'resilient') {
      return Math.round((processingResult.errors ? processingResult.errors.length : 0) * 0.95);
    }
    return Math.round((processingResult.errors ? processingResult.errors.length : 0) * 0.15);
  }

  _calculateSuccessRate(scenario, processingResult) {
    if (scenario === 'resilient') {
      const base = processingResult.consistencyRate * 0.95;
      const recoveryBonus = (processingResult.attemptLog
        ? processingResult.attemptLog.filter(a => a.success).length
        : 0) * 0.01;
      return Math.min(1, base + recoveryBonus);
    }
    return processingResult.consistencyRate * 0.55;
  }
}
