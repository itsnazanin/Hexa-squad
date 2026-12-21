import "./i18n";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTopbar";
import LanguageManager from "./core/components/LanguageManager";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
   <LanguageManager />
    <ScrollToTop />
    <App />
  </BrowserRouter>
)
