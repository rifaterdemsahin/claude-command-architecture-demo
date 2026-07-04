export const narrationScripts = [
  {
    id: 'step0',
    selector: '#step0',
    text: 'Step 0: Understanding the Exam Scenario. The Claude AI Architect Exam asks where to place a custom slash review command so all team members inherit it upon cloning the repository. The correct answer is in the .claude/commands/ directory inside the project repository. This ensures zero setup overhead, consistent configurations, and automatic distribution via git.',
    durationHint: 18,
  },
  {
    id: 'step1',
    selector: '#step1',
    text: 'Step 1: Architecture Overview. There are two competing approaches for command distribution. The naive user-local approach places commands in the tilde .claude directory, which is outside the repository and never shared via git. The resilient project-tracked approach places commands in the .claude/commands/ directory at the project root, making them part of the tracked repository.',
    durationHint: 16,
  },
  {
    id: 'step2',
    selector: '#step2',
    text: 'Step 2: Simulated Team Scenario. A five-developer team is simulated. With the naive approach, each developer must manually discover and configure their commands, wasting 10 to 25 minutes each. With the resilient approach, commands are auto-discovered from the project directory, requiring zero setup time and achieving 100 percent consistency across the team.',
    durationHint: 18,
  },
  {
    id: 'step3',
    selector: '#step3',
    text: 'Step 3: Metrics and Token Efficiency Analysis. The resilient approach achieves 98 percent success rate and 96 percent context efficiency, compared to the naive approach at 38 percent success rate. Token waste is reduced by 73 percent because fewer coordinator interventions are needed. Configuration drift drops from a score of 4 down to zero.',
    durationHint: 16,
  },
  {
    id: 'step4',
    selector: '#step4',
    text: 'Step 4: Production Deployment. Just as commands belong in the tracked repository for team inheritance, this entire demonstration follows the same philosophy. Everything is committed, versioned, and automatically deployed to GitHub Pages via GitHub Actions. The live site includes the animated presentation, interactive widgets, narrated walkthrough, and full comparison tables.',
    durationHint: 16,
  },
];

export function getNarrationBySelector(selector) {
  return narrationScripts.find(s => s.selector === selector) || null;
}

export function getNarrationById(id) {
  return narrationScripts.find(s => s.id === id) || null;
}
