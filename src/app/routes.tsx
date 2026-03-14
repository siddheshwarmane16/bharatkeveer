import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { Home } from "./pages/Home";
import { SendMessage } from "./pages/SendMessage";
import { ThankYou } from "./pages/ThankYou";
import { AdminLogin } from "./pages/AdminLogin";
import { AdminDashboard } from "./pages/AdminDashboard";
import { NotFound } from "./pages/NotFound";

import { AuthGuard } from "./components/AuthGuard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "send-message", Component: SendMessage },
      { path: "thank-you", Component: ThankYou },
      { path: "admin/login", Component: AdminLogin },
      {
        element: <AuthGuard />,
        children: [
          { path: "admin/dashboard", Component: AdminDashboard },
        ],
      },
      { path: "*", Component: NotFound },
    ],
  },
]);
