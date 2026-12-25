import { useEffect, useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { QrCode } from "lucide-react";
import { tables } from "./api";

function TableCard({ table, busy, toggle }) {
  const qr = useRef(null);
  const url = new URL("/menu", window.location.origin);
  url.searchParams.set("table", table.qrToken);
  function download() {
    const link = document.createElement("a");
    link.download = "Foodplex-Table-" + table.tableNumber + ".png";
    link.href = qr.current.toDataURL("image/png");
    link.click();
  }
  return (
    <article>
      <h3>Table {table.tableNumber}</h3>
      <p>{table.isActive ? "Accepting orders" : "Paused"}</p>
      <QRCodeCanvas ref={qr} value={url.href} size={768} level="M" marginSize={4} />
      <div>
        <button onClick={download}>Save PNG</button>
        <a href={url.href} target="_blank" rel="noreferrer">Test link</a>
        <button disabled={busy} onClick={toggle}>{table.isActive ? "Pause" : "Activate"}</button>
      </div>
    </article>
  );
}

export default function Tables() {
  const [list, setList] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let current = true;
    tables.list().then(rows => { if (current) setList(rows); })
      .catch(err => { if (current) setError(err.message); });
    return () => { current = false; };
  }, []);

  async function save(action) {
    setBusy(true);
    setError("");
    try {
      const updated = await action();
      setList(prev => [...prev.filter(t => t.id !== updated.id), updated]
        .sort((a,b) => a.tableNumber - b.tableNumber));
      return true;
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="qrPanel">
      <form onSubmit={async e => {
        e.preventDefault();
        const input = e.currentTarget.elements.number;
        if (await save(() => tables.create(input.valueAsNumber))) input.value = "";
      }}>
        <label>Table number <input name="number" type="number" min="1" max="9999" required /></label>
        <button className="primary" disabled={busy || !list}><QrCode /> Add table</button>
      </form>
      <p>Codes open {location.origin}. Pausing a table stops new orders without changing its code.</p>
      {["localhost","127.0.0.1","[::1]"].includes(location.hostname) &&
        <p role="alert">For phone scans, open the dashboard using your LAN address or public domain before saving codes.</p>}
      {error && <p role="alert">{error}</p>}
      {list?.length === 0 && <p>Add your first table above to generate its QR code.</p>}
      <div className="qrGrid">
        {list?.map(t => <TableCard key={t.id} table={t} busy={busy}
          toggle={() => save(() => tables.setActive(t.id, !t.isActive))} />)}
      </div>
    </section>
  );
}
