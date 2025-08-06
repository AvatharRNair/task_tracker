import React from "react";
import ReactDOM from "react-dom/client";
import { Refine } from "@refinedev/core";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";
import {
  RefineSnackbarProvider,
  notificationProvider,
} from "@refinedev/mui";
import { CssBaseline, GlobalStyles } from "@mui/material";
import { BrowserRouter } from "react-router-dom";

import { dataProvider } from "@refinedev/supabase";
import { supabaseClient } from "./utility"; // make sure this file exports the client
import { routerBindings, UnsavedChangesNotifier } from "@refinedev/react-router-v6";

import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root")!);

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <RefineKbarProvider>
        <RefineSnackbarProvider>
          <CssBaseline />
          <GlobalStyles styles={{ html: { WebkitFontSmoothing: "auto" } }} />
          <Refine
            routerProvider={routerBindings}
            dataProvider={dataProvider(supabaseClient)}
            notificationProvider={notificationProvider}
          >
            <App />
            <RefineKbar />
            <UnsavedChangesNotifier />
          </Refine>
        </RefineSnackbarProvider>
      </RefineKbarProvider>
    </BrowserRouter>
  </React.StrictMode>
);
