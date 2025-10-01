import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const elements = <h1>hello harpan</h1>;
const root = createRoot(document.getElementById("root"));
root.render(<App />);
