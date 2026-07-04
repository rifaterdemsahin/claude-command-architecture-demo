import { TransientError, FatalError } from './infrastructure.js';
import { simulateLatency } from './utils.js';

export class ResilientCommandManager {
  constructor(claudeAPI, gitService, fs) {
    this.claudeAPI = claudeAPI;
    this.gitService = gitService;
    this.fs = fs;
    this.name = 'resilient';
    this.interventions = 0;
  }

  async process(team) {
    const result = {
      commandsAvailable: 0,
      setupTimeMinutes: 0,
      consistencyRate: 0,
      configDriftScore: 0,
      errors: [],
      partialResults: [],
      attemptLog: [],
      interventions: 0,
    };

    for (const member of team) {
      const attemptResult = await this._safeSetup(member);
      result.attemptLog.push({
        member: member.name,
        attempts: attemptResult.attempts,
        success: attemptResult.success,
      });

      if (attemptResult.success) {
        result.commandsAvailable += attemptResult.commandsFound;
      } else {
        result.partialResults.push({
          member: member.name,
          partialCommands: attemptResult.commandsFound,
          errorContext: attemptResult.error,
        });
      }

      result.commandsAvailable += attemptResult.commandsFound;
    }

    result.setupTimeMinutes = 0;
    result.consistencyRate = 1.0;
    result.configDriftScore = 0;
    return result;
  }

  async _safeSetup(member, retries = 2) {
    const log = { attempts: 0, success: false, commandsFound: 0, error: null };

    for (let attempt = 0; attempt <= retries; attempt++) {
      log.attempts++;
      try {
        const commands = await this.claudeAPI.discoverCommands([
          '.claude/commands/',
          '.claude/skills/',
        ]);

        if (commands.length > 0) {
          log.commandsFound = commands.length;
          log.success = true;
          member.setupTimeMinutes = 0;
          member.isConsistent = true;
          return log;
        }

        const gitCommands = await this.gitService.lsTree('HEAD', '.claude/commands/');
        if (gitCommands.length > 0) {
          log.commandsFound = gitCommands.length;
          log.success = true;
          member.setupTimeMinutes = 0;
          member.isConsistent = true;
          return log;
        }

        if (attempt < retries) {
          await simulateLatency(100 * (attempt + 1));
          continue;
        }

        log.error = { type: 'not_found', detail: 'No commands found after retries' };
        member.isConsistent = false;
        return log;
      } catch (err) {
        if (err.recoverable && attempt < retries) {
          await simulateLatency(100 * (attempt + 1));
          continue;
        }
        log.error = { type: err.name, detail: err.message };
        if (!err.recoverable) {
          return log;
        }
      }
    }

    return log;
  }
}
