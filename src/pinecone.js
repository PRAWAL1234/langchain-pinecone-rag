import { Pinecone } from "@pinecone-database/pinecone";
import dotenv from "dotenv";
import { PineconeEmbeddings, PineconeStore } from "@langchain/pinecone";
dotenv.config();

export const embeddings = new PineconeEmbeddings({
  model: "multilingual-e5-large",
});

const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

export const pineconeIndex = pc.index("company-policy");

export const nameSpace = "novabyte-policy";

export const getVectorStore = () => {
  return PineconeStore.fromExistingIndex(embeddings, {
    pineconeIndex,
    namespace: nameSpace,
  });
};
