const base = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

async function request(path, method = "GET", body) {
  let response;
  try {
    response = await fetch(base + path, {
      method,
      credentials: "include",
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
      headers: body ? { "Content-Type": "application/json" } : {},
      body: JSON.stringify(body),
    });
  } catch {
    throw Error("Cannot reach Foodplex. Check your connection and try again.");
  }

  if (response.status === 401 && path !== "/login" && !(path === "/orders" && method === "POST")) {
    window.location.replace("/login");
    throw Error("Please sign in again.");
  }
  const result = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 409 && method === "PATCH")
      throw Error(
        "Another staff member updated this order. Check its latest status.",
      );
    throw Error(result?.error || "Request failed. Please try again.");
  }
  if (!result) throw Error("Check the API URL and Vite proxy.");
  return result;
}

export const api = {
  login: (credentials) => request("/login", "POST", credentials),
  session: () => request("/session"),
  logout: () => request("/logout", "POST", {}),
  list: () => request("/orders"),
  // The server verifies the CURRENT stage before advancing one step.
  advance: (order) =>
    request("/orders/" + order.id, "PATCH", { status: order.status }),
};

// The backend uses the same requestId to recognize retries.
export function placeOrder(
  { name, deliveryMethod, address, pickupTime, tableToken, cookingInstructions, cart },
  requestId,
) {
  return request("/orders", "POST", {
    requestId,
    name,
    deliveryMethod,
    ...(deliveryMethod === "dinein" ? { tableToken, cookingInstructions } : deliveryMethod === "pickup" ? { pickupTime } : { address }),
    items: cart.map(({ id, quantity }) => ({ id, quantity })),
  });
}

export const tables = {
  resolve: token => request("/tables/resolve/" + encodeURIComponent(token)),
  list: () => request("/tables"),
  create: tableNumber => request("/tables", "POST", { tableNumber }),
  setActive: (id, isActive) => request("/tables/" + id, "PATCH", { isActive }),
};
