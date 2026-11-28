import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import ChristmasPage from "./christmas/ChristmasPage";
import SubscribePage from "./subscribe/SubscribePage";
import "./styles.css";

/* Pages: home, the Christmas book companion (/christmas) and the plans page (/subscribe). */
const path = window.location.pathname.replace(/\/+$/, "").toLowerCase();
const Page = path === "/christmas" ? ChristmasPage : path === "/subscribe" ? SubscribePage : App;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Page />
  </StrictMode>
);
