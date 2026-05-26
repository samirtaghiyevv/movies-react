import { Helmet } from "react-helmet";
import { Outlet } from "react-router-dom";
import NavBar from "./navbar";
import { useEffect, useState } from "react";
import { useTheme } from "../../stores/theme/hooks";
import SideBar from "./sidebar";
import { useModal } from "../../stores/modal/hooks";
import Modal from "../../components/modal";

const MainLayout = () => {
  const [isDark, setIsDark] = useState(false);
  const theme = useTheme();
  const modal = useModal();

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else if (theme === "system") {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;
      if (prefersDark) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } else {
      document.documentElement.classList.remove("dark");
    }

    if (document.documentElement.classList.contains("dark")) {
      setIsDark(true);
    } else {
      setIsDark(false);
    }
  }, [theme]);

  return (
    <>
      <Helmet>
        <link
          rel="icon"
          type="image/svg+xml"
          href={isDark ? "/images/logo-dark.png" : "/images/logo-light.png"}
        />
      </Helmet>
      {modal && <Modal modal={modal} />}
      <div className="font-primary flex flex-col bg-light-background dark:bg-dark-background text-black dark:text-white h-screen max-h-screen selection:bg-primary overflow-hidden">
        <NavBar />
        <div className="flex flex-1 overflow-hidden relative">
          <div className="">
            <SideBar />
          </div>

          <main className="flex-1 overflow-y-auto h-full scroll-none">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
};

export default MainLayout;
