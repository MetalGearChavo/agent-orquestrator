import { Agent } from "./types";

export const agents: Record<string, Agent> = {
  planner: {
    id: "planner",
    model: "llama3",
    systemPrompt: "Divide complext tasks in clear steps"
  },
  executor: {
    id: "executor",
    model: "llama3:13b",
    systemPrompt: "Resolve task step by step."
  },
  reviewer: {
    id: "reviewer",
    model: "dolphin-mixtral",
    systemPrompt: "Revise, correct and improve response"
  }
};