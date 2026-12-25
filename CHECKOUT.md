# Foodplex checkout

1. Start the standalone Foodplex Express backend with its PostgreSQL database configured. Set PORT=3000 and FRONTEND_ORIGIN=http://localhost:5173 in the backend .env. Restart the backend after changes.
2. In this frontend folder run `npm ci` and `npm run dev`.
3. Open http://localhost:5173/menu and add a dish. Open the cart, confirm the items, choose delivery or pickup and submit the details. Only a confirmed order clears the cart.
4. Open http://localhost:5173/dashboard in another tab and sign in. The new ticket should appear within the next five-second poll.

The Vite development proxy forwards /api to http://127.0.0.1:3000. No frontend .env is required. If using a different backend, change the proxy target or set VITE_API_URL to the API base including /api. The backend origin setting must match the browser's frontend origin exactly. For deployment, serve over HTTPS and proxy /api to Express. Keep JWT and database secrets on the server.

Cart.jsx calls placeOrder in src/pages/dashboard/api.js. The server calculates prices from item IDs and quantities. If a response is lost, retry with the same details on the same checkout screen. Leaving the cart or reloading resets the temporary request ID. Check with staff before resubmitting an uncertain order after a reload.
