

import { useState } from "react";
import Products from "./products.jsx";
import Messages from "./messages.jsx";
import Users from "./users.jsx"
import Form from "./forms.jsx"
import Favoritecolor from "../hooks/useState.jsx";
import Hook from "../hooks/useEffect.jsx";
import "./App.css"

export default function App() {
  const [page, setPage] = useState("products");

  return (
    <div>
      <h1>Dynamic React App</h1>

      <nav className="links">
        <button onClick={() => setPage("products")}>Products</button>
        <button onClick={() => setPage("messages")}>Messages</button>
        <button onClick={() => setPage("users")}>Users</button>
        <button onClick={() => setPage("form")}>Form</button>
        <button onClick={() => setPage("color")}>Color</button>
        <button onClick={( ) => setPage("hook")}>Hooks</button>
        
      </nav>

      <hr />

      {page === "products" && <Products />}
      {page === "messages" && <Messages />}
      {page === "users" && <Users />}
      {page === "form" && <Form />}
      {page==="color" && <Favoritecolor />}
      {page === "hook" && <Hook />}
    </div>
  );
}
