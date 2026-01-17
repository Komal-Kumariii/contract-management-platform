import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BlueprintProvider } from "./store/blueprintStore";
import { ContractProvider } from "./store/contractStore";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BlueprintProvider>
      <ContractProvider>
        <App />
      </ContractProvider>
    </BlueprintProvider>
  </React.StrictMode>
);



