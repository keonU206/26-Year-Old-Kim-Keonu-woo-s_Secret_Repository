import { createBrowserRouter } from "react-router";
import MainPage from "./pages/MainPage";
import LowestPricePage from "./pages/LowestPricePage";
import LowestPriceDetailPage from "./pages/LowestPriceDetailPage";
import OrderPage from "./pages/OrderPage";
import LoginPage from "./pages/LoginPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginPage,
  },
  {
    path: "/main",
    Component: MainPage,
  },
  {
    path: "/lowest-price",
    Component: LowestPricePage,
  },
  {
    path: "/lowest-price/:id",
    Component: LowestPriceDetailPage,
  },
  {
    path: "/order",
    Component: OrderPage,
  },
]);
