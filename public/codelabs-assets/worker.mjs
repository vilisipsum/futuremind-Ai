import { interpret } from "./runtime.mjs";

self.onmessage = ({ data }) => {
  if (!data || typeof data.source !== "string" || !Array.isArray(data.cases)) return;
  if (data.source.length > 3200 || data.cases.length < 1 || data.cases.length > 5) return;
  const results = [];
  for (const example of data.cases) {
    const result = interpret(data.source, example);
    results.push(result);
    if (result.error || result.name) break;
  }
  while (results.length < data.cases.length) {
    results.push({ error: "Not run. Fix the earlier issue and try again." });
  }
  self.postMessage(results);
};
