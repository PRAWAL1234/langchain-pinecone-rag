import getLlmRespone from "./src/LLM.js";

let prompt =
  "how many  Marriage leaves can a NOVA BYTE TECH employee carry forword";

const response = await getLlmRespone(prompt);
console.log(response);
