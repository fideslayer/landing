import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app";
import "./styles.css";
import "./responsive.css";

const rootElement = document.querySelector("#root");

if (rootElement === null) {
  throw new Error("Root element #root was not found.");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
