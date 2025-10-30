

import { useState } from "react";
import Products from "./products.jsx";
import Messages from "./messages.jsx";
import "./App.css"

export default function App() {
  const [page, setPage] = useState("products");

  return (
    <div>
      <h1>Dynamic React App</h1>

      <nav className="links">
        <button onClick={() => setPage("products")}>Products</button>
        <button onClick={() => setPage("messages")}>Messages</button>
      </nav>

      <hr />

      {page === "products" && <Products />}
      {page === "messages" && <Messages />}
    </div>
  );
}
