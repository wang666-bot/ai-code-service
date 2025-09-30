

import { ChatOllama } from "@langchain/ollama";

const ollama = new ChatOllama({
  baseUrl: "http://localhost:11434", // Ollama 默认地址
  model: "qwen3:30b-a3b-instruct-2507-q8_0", // 你下载的模型名称
  temperature: 0.7, // 可选：控制创造性
});

export default ollama;
