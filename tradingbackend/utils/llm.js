import fetch from "node-fetch";

export const llm = {
  invoke: async (prompt) => {
    const res = await fetch("http://localhost:5000/api/qwenhf/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });

    if (!res.ok) {
      throw new Error(`LLM error: ${res.statusText}`);
    }

    const data = await res.json();

    return {
      content: data.answer  // unify API shape for all agents
    };
  }
};
