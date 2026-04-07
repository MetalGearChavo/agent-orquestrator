import axios from "axios";

const OLLAMA_URL = "http://localhost:11434/api/generate";

export async function generate(model: string, prompt: string) {
  const res = await axios.post(OLLAMA_URL, {
    model,
    prompt,
    stream: false
  });

  return res.data.response as string;
}