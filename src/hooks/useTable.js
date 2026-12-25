import { useEffect, useState } from "react";
import { tables } from "../pages/dashboard/api";

const key = "foodplex.table";

export default function useTable() {
  const [token, setToken] = useState(() =>
    new URLSearchParams(location.search).get("table") ?? sessionStorage.getItem(key)
  );
  const [table, setTable] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (token === null) return;
    let cancelled = false;
    sessionStorage.removeItem(key);
    // Remove the QR parameter from history so Back cannot restore a previous table.
    const url = new URL(location.href);
    url.searchParams.delete("table");
    history.replaceState(history.state, "", url);
    async function resolve() {
      try {
        if (!/^[a-f0-9-]{36}$/i.test(token)) throw Error("Invalid table code. Please scan again.");
        const result = await tables.resolve(token);
        if (cancelled) return;
        sessionStorage.setItem(key, token);
        setTable({ ...result, token });
      } catch (err) {
        if (!cancelled) setError(err.message);
      }
    }
    resolve();
    return () => { cancelled = true; };
  }, [token]);

  function leaveTable() {
    sessionStorage.removeItem(key);
    setToken(null);
    setTable(null);
    setError("");
  }
  return { table, leaveTable, tableError: error, resolving: token !== null && !table && !error };
}
