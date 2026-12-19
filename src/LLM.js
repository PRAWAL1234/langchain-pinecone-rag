import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv";
import { getVectorStore } from "./pinecone.js";
dotenv.config();

const llm = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0,
  apiKey: process.env.GROQ_API_KEY,
});
const vectorStore = await getVectorStore();

const getLlmRespone = async (question) => {
  if (!question) return alert("Please write a prompt");
  const result = await vectorStore.similaritySearch(question, 10);
  const context = result.map((docs) => docs.pageContent).join("\n");

  const prompt = `Answer the questions from only this context 
  if the answer is not in the context just say i don't know
  context: ${context},
  question: ${question}
  `;

  const aiMsg = llm.invoke(prompt);
  return (await aiMsg).content;
};

export default getLlmRespone;
