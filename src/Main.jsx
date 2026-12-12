import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "../services/store.js";
import Initializer from "./components/Initializer.jsx";
import "./data/exportData";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <Initializer/>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
