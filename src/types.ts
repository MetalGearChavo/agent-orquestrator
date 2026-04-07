export type AgentRole = "planner" | "executor" | "reviewer";

export interface Agent {
  id: AgentRole;
  model: string;
  systemPrompt: string;
}

export interface StepResult {
  agent: AgentRole;
  output: string;
}