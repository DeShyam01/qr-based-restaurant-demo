import { useCallback, useState, useEffect, useRef } from "react";
import {
  Bike, Utensils, QrCode,
  ShoppingBag,
  Search,
  Printer,
  ArrowRight,
  ChevronRight,
  CalendarDays,
  Check,
  SlidersHorizontal,
  MapPin,
  Clock3,
} from "lucide-react";
const stages = ["New", "Preparing", "Ready", "Completed"];
import { api } from "./api.js";
import Tables from "./Tables";
import "./dashboard.css";

const totalQtyLabel = (o) =>
  o.items.length === 1 && o.items[0].qty === 1 ? "item" : "items";
const money = (n) => "₹" + n.toLocaleString("en-IN");
const date = (n, opts) =>
  new Date(n).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", ...opts });
const clock = (n) =>
  date(n, { hour: "numeric", minute: "2-digit", hour12: true });
function Status({ status, dine }) {
  return <span className={"tag s" + stages.indexOf(status)}> {dine && status === "Completed" ? "Served" : status}</span>;
}
function Method({ type }) {
  return (
    <span className="method">
      {type === "Delivery" ? <Bike /> : type === "Dine-in" ? <Utensils /> : <ShoppingBag />}
      {type}
    </span>
  );
}
export default function Dashboard() {
  const [session, setSession] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api
      .session()
      .then((data) => {
        if (active && data.ok) setSession(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      });
    return () => {
      active = false;
    };
  }, []);

  if (!session)
    return (
      <main className="fp staff">
        {error ? (
          <div>
            <p role="alert">{error}</p>
            <button
              className="primary"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        ) : (
          "Checking session…"
        )}
      </main>
    );
  return <Orders />;
}

function Orders() {
  const [showTables, setShowTables] = useState(false);
  const [orders, setOrders] = useState([]),
    [selected, select] = useState(null);
  const [tab, setTab] = useState("All"),
    [query, search] = useState(""),
    [type, filter] = useState("");
  const [sync, setSync] = useState("Loading"),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const [now, tick] = useState(Date.now),
    ticket = useRef(),
    seq = useRef(0),
    loading = useRef(false);
  const refresh = useCallback(async function refresh(force = false) {
    if (loading.current && !force) return;
    loading.current = true;
    const id = ++seq.current;
    try {
      const data = await api.list();
      if (!Array.isArray(data)) throw Error("Expected an order list");
      if (id === seq.current) {
        setOrders(data);
        select((current) => current ?? data[0]?.id ?? null);
        setSync("Connected");
        tick(Date.now());
      }
    } catch {
      if (id === seq.current) setSync("Offline");
    } finally {
      if (id === seq.current) loading.current = false;
    }
  }, []);

  useEffect(() => {
    const first = setTimeout(refresh, 0);
    const timer = setInterval(refresh, 5000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [refresh]);
  const matches = orders.filter(
    (o) =>
      (!type || o.type === type) &&
      ("#" + o.id + " " + o.name + (o.tableNumber ? " Table " + o.tableNumber : "") + " " + o.items.map((i) => i.dish).join(" "))
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const visible = matches.filter((o) => tab === "All" || tab === o.status);
  const order = visible.find((o) => o.id === selected) || visible[0];
  function reset() {
    filter("");
    search("");
    setTab("All");
    select(null);
  }
  async function advance() {
    setBusy(true);
    setError("");
    try {
      await api.advance(order);
    } catch (e) {
      setError(e.message);
    } finally {
      await refresh(true);
      setBusy(false);
    }
  }
  return (
    <div className="fp">
      <main className="wrap">
        <div className="heading">
          <h1>
            {showTables ? <>Table <i>QRs</i></> : <>Website <i>orders</i></>}
          </h1>
          <button className="primary" onClick={() => setShowTables(!showTables)}>
            <QrCode /> {showTables ? "View orders" : "Table QRs"}
          </button>
          <span className="date">
            <CalendarDays />
            {date(now, {
              weekday: "short",
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>
        {showTables ? <Tables /> : <>
        <div className="tabs">
          {["All", ...stages].map((t) => (
            <button
              key={t}
              aria-pressed={tab === t}
              onClick={() => {
                setTab(t);
                select(null);
              }}
            >
              {t === "All" ? "All orders" : t === "Completed" && type === "Dine-in" ? "Served" : t}
              <b>
                {matches.filter((o) => t === "All" || o.status === t).length}
              </b>
            </button>
          ))}
        </div>
        {error && <p role="alert">{error}</p>}
        {sync === "Offline" && (
          <p role="alert">
            Orders may be out of date. Retrying every 5 seconds.
          </p>
        )}
        <div className="layout">
          <section>
            <div className="controls">
              <label>
                <Search />
                <input
                  type="search"
                  aria-label="Search orders"
                  placeholder="Search table, ID, name or dish"
                  value={query}
                  onChange={(e) => search(e.target.value)}
                />
              </label>
              <label>
                <SlidersHorizontal />
                <select
                  aria-label="Order type"
                  value={type}
                  onChange={(e) => filter(e.target.value)}
                >
                  <option value="">All types</option>
                  <option>Dine-in</option>
                  <option>Delivery</option>
                  <option>Pickup</option>
                </select>
              </label>
            </div>
            <div className="list">
              <div className="row labels">
                <span>Order</span>
                <span>Customer</span>
                <span>Type</span>
                <span>Total</span>
                <span>Status</span>
              </div>
              {visible.map((o) => (
                <button
                  className="row"
                  key={o.id}
                  aria-pressed={order.id === o.id}
                  onClick={() => {
                    select(o.id);
                    if (innerWidth <= 900)
                      ticket.current.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <strong>
                    #{o.id}
                    <small>
                      {date(o.time, { day: "numeric", month: "short" })} ·{" "}
                      {clock(o.time)}
                    </small>
                  </strong>
                  <span>
                    {o.tableNumber ? <b>Table {o.tableNumber}</b> : o.name}
                    <small>
                      {o.items.reduce((n, i) => n + i.qty, 0)}{" "}
                      {totalQtyLabel(o)}
                    </small>
                  </span>
                  <Method type={o.type} />
                  <strong>{money(o.totalAmount)}</strong>
                  <Status dine={o.tableNumber} status={o.status} />
                  <ChevronRight />
                </button>
              ))}
              {!visible.length && (
                <div className="empty">
                  {sync === "Offline" && !orders.length ? (
                    "Unable to load orders."
                  ) : sync === "Loading" ? (
                    "Loading orders…"
                  ) : orders.length ? (
                    <>
                      <p>No matching orders</p>
                      <button onClick={reset}>Clear filters</button>
                    </>
                  ) : (
                    "Waiting for website orders"
                  )}
                </div>
              )}
            </div>
          </section>
          {order && (
            <aside ref={ticket}>
              <div className="line">
                <small>ORDER DETAILS</small>
                <button
                  title="Print ticket"
                  aria-label="Print ticket"
                  onClick={() => window.print()}
                >
                  <Printer />
                </button>
              </div>
              <div className="line">
                <h2>#{order.id}</h2>
                <Status dine={order.tableNumber} status={order.status} />
              </div>
              <div className="timing">
                <Clock3 />
                {date(order.time, { day: "numeric", month: "short" })} ·{" "}
                {clock(order.time)}
                <span>•</span>
                <Method type={order.type} />
              </div>
              <div className="block">
                <h3>{order.tableNumber && "Table " + order.tableNumber + " · "}{order.name}</h3>
                {order.cookingInstructions && <p className="kitchenNote"><b>Kitchen note</b><br />{order.cookingInstructions}</p>}
                {order.pickupTime && <p>Pickup at {order.pickupTime}</p>}
                {order.address && (
                  <div className="address">
                    <MapPin />
                    {order.address}
                  </div>
                )}
              </div>
              <div className="block">
                {order.items.map((i, k) => (
                  <div className="dish" key={k}>
                    <b>{i.qty} ×</b>
                    {i.dish}
                    <span>{money(i.price * i.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="line bill">
                Total<strong>{money(order.totalAmount)}</strong>
              </div>
              {order.status === "Completed" ? (
                <div className="done">
                  <Check />
                  {order.tableNumber ? "Served" : "Order completed"}
                </div>
              ) : (
                <button
                  className="advance"
                  disabled={busy || sync === "Offline"}
                  onClick={() => advance()}
                >
                  {
                    ["Accept order", "Mark as ready", order.tableNumber ? "Mark as served" : "Complete order"][
                      stages.indexOf(order.status)
                    ]
                  }
                  <ArrowRight />
                </button>
              )}
            </aside>
          )}
        </div>
        </>}
      </main>
    </div>
  );
}
