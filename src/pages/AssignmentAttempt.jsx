import { useState } from "react";
import SQLEditor from "../components/SQLEditor";
import ResultTable from "../components/ResultTable";
import HintBox from "../components/HintBox";
import { executeQuery } from "../services/queryService";
import { getHint } from "../services/hintService";

export default function AssignmentAttempt({ assignment }) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [hint, setHint] = useState("");
  const [loading, setLoading] = useState(false);

  const runQuery = async () => {
    setLoading(true);
    const res = await executeQuery(query);
    setResult(res);
    setLoading(false);
  };

  const fetchHint = async () => {
    const h = await getHint(query);
    setHint(h);
  };

  return (
    <div className="attempt">
      <h2>{assignment.title}</h2>
      <p>Write a query to find active users.</p>

      <SQLEditor value={query} onChange={setQuery} />

      <div className="actions">
        <button onClick={runQuery}>Execute Query</button>
        <button onClick={fetchHint}>Get Hint</button>
      </div>

      {loading && <p>Executing securely...</p>}
      {result && <ResultTable data={result} />}
      {hint && <HintBox text={hint} />}
    </div>
  );
}
