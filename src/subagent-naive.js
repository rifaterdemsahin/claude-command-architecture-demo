import { TransientError, FatalError, ConfigDriftError } from './infrastructure.js';
import { simulateLatency, randomBetween } from './utils.js';

export class NaiveCommandManager {
  constructor(claudeAPI, gitService, fs) {
    this.claudeAPI = claudeAPI;
    this.gitService = gitService;
    this.fs = fs;
    this.name = 'naive';
    this.interventions = 0;
  }

  async process(team) {
    const result = {
      commandsAvailable: 0,
      setupTimeMinutes: 0,
      consistencyRate: 0,
      configDriftScore: 0,
      errors: [],
      interventions: 0,
    };

    for (const member of team) {
      try {
        await this._setupForMember(member, result);
      } catch (err) {
        result.errors.push({ member: member.name, error: err.message });
        this.interventions++;
        result.interventions++;
      }
    }

    result.consistencyRate = this._calculateConsistency(team);
    result.configDriftScore = this._calculateDrift(team);
    return result;
  }

  async _setupForMember(member, result) {
    let discovered;
    try {
      discovered = await this.claudeAPI.discoverCommands(['~/.claude/commands/']);
    } catch (err) {
      throw new TransientError('Failed to discover local commands', { member: member.name, cause: err });
    }

    if (discovered.length === 0) {
      const manualSetupMinutes = randomBetween(10, 25);
      member.setupTimeMinutes = manualSetupMinutes;
      result.setupTimeMinutes += manualSetupMinutes;

      try {
        const found = await this.fs.glob('**/.claude/commands/*.js');
        if (found.length === 0) {
          member.isConsistent = false;
          return;
        }
        discovered = found;
      } catch (err) {
        throw new TransientError('Glob search failed', { member: member.name });
      }
    }

    for (const cmdPath of discovered) {
      try {
        await this.claudeAPI.registerCommand('review', cmdPath);
        result.commandsAvailable++;
      } catch (err) {
        throw new FatalError('Command registration failed', { member: member.name, path: cmdPath });
      }
    }
  }

  _calculateConsistency(team) {
    const consistent = team.filter(m => m.isConsistent).length;
    return team.length > 0 ? consistent / team.length : 0;
  }

  _calculateDrift(team) {
    const versions = new Set();
    for (const m of team) {
      const hash = `${m.name}:${m.isConsistent}`;
      versions.add(hash);
    }
    return versions.size - 1;
  }
}
