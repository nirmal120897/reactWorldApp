import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  // Route,
} from "react-router-dom";
import { About } from "./pages/About";
import { Home } from "./pages/Home";
import { Layout } from "./components/Layout";

import { ErrorPage } from "./components/errorpage";
import { Countrylist } from "./pages/country";
import { Contact } from "./pages/Contact";
import { Countrydetail } from "./pages/countyDetail";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: (
          <>
            <Home />
          </>
        ),
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "countries",
        element: <Countrylist />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "country/:name",
        element: <Countrydetail />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />,
);
