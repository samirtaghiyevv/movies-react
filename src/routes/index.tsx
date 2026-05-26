import { createBrowserRouter, type RouteObject } from "react-router-dom";
import MainLayout from "../layouts/main";
import Home from "../pages/home";
import Detail from "../pages/detail";
import Genre from "../pages/genre";
import Search from "../pages/search";

const router: RouteObject[] = [
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "search",
        element: <Search />,
      },
      {
        path: "genre/:media/:id",
        element: <Genre />,
      },
      {
        path: ":media_type/:id/:name",
        element: <Detail />,
      },
    ],
  },
];

export default createBrowserRouter(router);
