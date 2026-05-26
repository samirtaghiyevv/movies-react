import { createRoot } from "react-dom/client";
import "./assets/css/tailwind.css";
import { RouterProvider } from "react-router-dom";
import routes from "./routes";
import { Provider } from "react-redux";
import { store } from "./stores";
import "./i18n";

const root = document.getElementById("root") as HTMLElement;

createRoot(root).render(
  <Provider store={store}>
    <RouterProvider router={routes} />
  </Provider>,
);
