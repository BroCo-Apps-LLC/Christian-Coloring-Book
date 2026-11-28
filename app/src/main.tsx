import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import ChristmasPage from "./christmas/ChristmasPage";
import "./styles.css";

/* Two pages: the home page, and the Christmas book companion at /christmas. */
const path = window.location.pathname.replace(/\/+$/, "").toLowerCase();
const Page = path === "/christmas" ? ChristmasPage : App;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Page />
  </StrictMode>
);
