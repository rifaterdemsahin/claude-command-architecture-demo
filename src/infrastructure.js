import { simulateLatency, randomBetween, randomInt } from './utils.js';

export class TransientError extends Error {
  constructor(message, context = {}) {
    super(message);
    this.name = 'TransientError';
    this.recoverable = true;
    this.context = context;
    this.timestamp = Date.now();
  }
}

export class FatalError extends Error {
  constructor(message, context = {}) {
    super(message);
    this.name = 'FatalError';
    this.recoverable = false;
    this.context = context;
    this.timestamp = Date.now();
  }
}

export class ConfigDriftError extends Error {
  constructor(message, context = {}) {
    super(message);
    this.name = 'ConfigDriftError';
    this.recoverable = false;
    this.context = context;
    this.timestamp = Date.now();
  }
}

export class FileSystem {
  async readFile(path) {
    await simulateLatency(30, 10);
    return `# Mock content for ${path}\n`;
  }

  async writeFile(path, content) {
    await simulateLatency(40, 15);
    return true;
  }

  async exists(path) {
    await simulateLatency(10, 5);
    return false;
  }

  async glob(pattern) {
    await simulateLatency(25, 10);
    return [];
  }
}

export class GitService {
  async clone(url, targetDir) {
    await simulateLatency(200, 50);
    return targetDir;
  }

  async pull(targetDir) {
    await simulateLatency(100, 30);
    return true;
  }

  async lsTree(ref, path) {
    await simulateLatency(30, 10);
    return [];
  }
}

export class ClaudeCodeAPI {
  async discoverCommands(searchPaths) {
    await simulateLatency(40, 15);
    return [];
  }

  async registerCommand(name, filePath) {
    await simulateLatency(20, 8);
    return true;
  }

  async executeCommand(name, args) {
    await simulateLatency(randomBetween(50, 200), 30);
    return { stdout: 'mock output', stderr: '', exitCode: 0 };
  }
}
