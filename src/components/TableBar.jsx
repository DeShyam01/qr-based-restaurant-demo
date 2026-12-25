import { Link } from "react-router-dom";
import useCart from "../hooks/useCart";
import { Utensils } from "lucide-react";

export default function TableBar({ menu = false }) {
  const { table, resolving, tableError, leaveTable, myCart } = useCart();
  if (!table && !resolving && !tableError) return null;
  const count = myCart.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <div className="tableBar" role="status">
      <Utensils size={18} />
      <strong>{resolving ? "Checking table…" : tableError || "Dine-in · Table " + table.tableNumber}</strong>
      {!resolving && <button onClick={leaveTable}>{tableError ? "Use pickup or delivery" : "Leave table"}</button>}
      {menu && table && <Link to="/cart">Cart ({count}) →</Link>}
    </div>
  );
}
