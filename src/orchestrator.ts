import { generate } from "./llm";
import { agents } from "./agents";
import { StepResult } from "./types";

export async function runTask(input: string) {
  const steps: StepResult[] = [];

if (!agents.planner || !agents.executor || !agents.reviewer){
    throw new Error("A required agent is not preset")
}

  // 1. Planner
  const planPrompt = `
  ${agents.planner.systemPrompt}
  
  Tarea: ${input}
  `;

  const plan = await generate(agents.planner.model, planPrompt);

  steps.push({ agent: "planner", output: plan });

  // 2. Executor
  const execPrompt = `
  ${agents.executor.systemPrompt}
  
  Plan:
  ${plan}
  
  Ejecuta la solución.
  `;

  const execution = await generate(agents.executor.model, execPrompt);

  steps.push({ agent: "executor", output: execution });

  // 3. Reviewer
  const reviewPrompt = `
  ${agents.reviewer.systemPrompt}
  
  Resultado:
  ${execution}
  
  Mejora la respuesta final.
  `;

  const final = await generate(agents.reviewer.model, reviewPrompt);

  steps.push({ agent: "reviewer", output: final });

  return {
    input,
    steps,
    final
  };
}