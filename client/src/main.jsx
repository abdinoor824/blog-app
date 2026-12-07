import axios from "axios";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import  {ContextProvider} from "./components/context/context.jsx";

// Set VITE_API_URL to the deployed backend URL; falls back to local dev.
axios.defaults.baseURL = import.meta.env.VITE_API_URL || "http://localhost:3000";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ContextProvider>
    <BrowserRouter>

      <App />
    </BrowserRouter>
    </ContextProvider>
  </StrictMode>
);
