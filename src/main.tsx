import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import App from "./App";
import { ProductList } from "./components/ProductList";
import { ProductDelete } from "./components/ProductDelete";
import { ProductModify } from "./components/ProductModify";
import { ProductModifyVisibility } from "./components/ProductModifyVisibility";
import { ProductAdd } from "./components/ProductAdd";
import { ProductAdd2 } from "./components/ProductAdd2";
import { ProductColorPicker } from "./components/ProductColorPicker";

const router = createBrowserRouter([
  {
    path: "/",
    Component: ProductList,
  },
  {
    path: "/termek_felvetel",
    Component: ProductAdd,
  },
  {
    path: "/termek_felvetel2",
    Component: ProductAdd2,
  },
  {
    path: "/termek_torles",
    Component: ProductDelete,
  },
  {
    path: "/termek_modositas",
    Component: ProductModify
  },
  {
    path: "/termek_lathatosag",
    Component: ProductModifyVisibility
  },
  {
    path: "/termek_szinvalaszto",
    Component: ProductColorPicker
  }
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
