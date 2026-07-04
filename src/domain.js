export class CommandDefinition {
  constructor(name, filePath, location, content) {
    this.name = name;
    this.filePath = filePath;
    this.location = location;     // 'project' | 'user-global'
    this.content = content;
    this.version = 1;
    this.createdAt = new Date();
  }

  clone() {
    const c = new CommandDefinition(this.name, this.filePath, this.location, this.content);
    c.version = this.version;
    c.createdAt = this.createdAt;
    return c;
  }
}

export class TeamMember {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.localCommands = [];
    this.setupTimeMinutes = 0;
    this.isConsistent = true;
  }
}

export class SimulationResult {
  constructor(scenario) {
    this.scenario = scenario;
    this.totalCommands = 0;
    this.commandsAvailable = 0;
    this.setupTimeMinutes = 0;
    this.consistencyRate = 0;
    this.configDriftScore = 0;
    this.tokenWaste = 0;
    this.coordinatorInterventions = 0;
    this.errorsEncountered = 0;
    this.destructiveActionsBlocked = 0;
    this.successRate = 0;
    this.durationMs = 0;
    this.metadata = {};
  }

  availabilityRate() {
    return this.totalCommands > 0 ? this.commandsAvailable / this.totalCommands : 0;
  }

  summarize() {
    return {
      scenario: this.scenario,
      commandsAvailable: this.commandsAvailable,
      commandTotal: this.totalCommands,
      availabilityRate: this.availabilityRate(),
      setupTimeMinutes: this.setupTimeMinutes,
      consistencyRate: this.consistencyRate,
      configDriftScore: this.configDriftScore,
      tokenWaste: this.tokenWaste,
      coordinatorInterventions: this.coordinatorInterventions,
      errorsEncountered: this.errorsEncountered,
      destructiveActionsBlocked: this.destructiveActionsBlocked,
      successRate: this.successRate,
      durationMs: this.durationMs,
    };
  }
}
