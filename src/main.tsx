import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Header } from "./layout/header";
import { Footer } from "./layout/footer";
import "./css/App.css";
import "./css/index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <StrictMode>
      <Header />
      <App />
      <Footer />
    </StrictMode>
  </BrowserRouter>
);
