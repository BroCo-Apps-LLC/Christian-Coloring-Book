import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import ChristmasPage from "./christmas/ChristmasPage";
import SubscribePage from "./subscribe/SubscribePage";
import "./styles.css";

/* Pages: home, the Christmas book companion (/christmas) and the plans page (/subscribe). */
const path = window.location.pathname.replace(/\/+$/, "").toLowerCase();
/* The plans page stays hidden until Dan approves the prices: /subscribe shows the
   home page. Add ?preview=1 to see it (for review only). Set SUBSCRIBE_LIVE to true to publish. */
const SUBSCRIBE_LIVE = false;
const showPlans = path === "/subscribe" && (SUBSCRIBE_LIVE || new URLSearchParams(window.location.search).has("preview"));
const Page = path === "/christmas" ? ChristmasPage : showPlans ? SubscribePage : App;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Page />
  </StrictMode>
);
