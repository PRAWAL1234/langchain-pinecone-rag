import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { PineconeStore } from "@langchain/pinecone";
import { embeddings, nameSpace, pineconeIndex } from "./pinecone.js";
//1. pdf load
const loader = new PDFLoader(
  "data/Nova_Byte_Tech_Leave_and_WFH_Policy_Handbook_2026.pdf",
);
const docs = await loader.load();

//2. Chunks them
const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 500,
  chunkOverlap: 100,
});
const Chunks = await splitter.splitDocuments(docs);

//3. embenddings + store in vector db
await PineconeStore.fromDocuments(Chunks, embeddings, {
  pineconeIndex,
  namespace: nameSpace,
});
console.log("All data stored in Vectore DB");
