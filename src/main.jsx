import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router";
import Contact from "./Pages/Contact.jsx";
import About from "./Pages/About.jsx";
import Home from "./Pages/Home.jsx";
import RootLayout from "./Layouts/RootLayout.jsx";
import PlantDetails from "./Pages/PlantDetails.jsx";
import Navbar from "./Components/Navbar.jsx";
import LoadingSpinner from "./Components/LoadingSpinner.jsx";
import axios from "axios";
import Cart from "./Pages/Cart.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    hydrateFallbackElement: <LoadingSpinner />,
    children: [
      {
        index: true,
        element: <Home />,
        loader: () => fetch("https://openapi.programming-hero.com/api/plants"),
      },
      {
        path: "/home",
        element: <Home />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/about",
        // element: <About />,
        Component: About,
      },
      {
        path: "/plant-details/:id",
        Component: PlantDetails,
        loader: ({ params }) =>
          axios("https://openapi.programming-hero.com/api/plant/${params.id}"),
      },
      {
        path: "/cart",
        element: Cart,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
    {/* <App /> */}
  </StrictMode>
);
