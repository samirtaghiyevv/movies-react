import { TextAlignJustify, X } from "lucide-react";
import Selection from "../../../components/Selection";
import { language } from "../../../constants/language";
import { theme } from "../../../constants/theme";
import { setTheme } from "../../../stores/theme/actions";
import Logo from "./Logo";
import Search from "./Search";
import { useSidebar } from "../../../stores/sidebar/hooks";
import { setSidebarOpen } from "../../../stores/sidebar/actions";
import { setLanguage } from "../../../stores/language/actions";
import { useTranslation } from "react-i18next";

const NavBar = () => {
  const isOpen = useSidebar();
  const { i18n } = useTranslation();

  const clickHandle = () => {
    setSidebarOpen(!isOpen);
  };

  const clickLanguage = async (value: string) => {
    setLanguage(value);
    await i18n.changeLanguage(value.split("-")[0]);
  };

  return (
    <nav className="flex items-center justify-between md:px-5 px-3 h-14 gap-2">
      <Logo />
      <Search />
      <div className="flex gap-2">
        <Selection
          title="theme"
          options={theme}
          onChange={(value: string) => {
            setTheme(value as "light" | "dark" | "system");
          }}
        />
        <Selection
          title="language"
          options={language}
          onChange={(value: string) => {
            clickLanguage(value);
          }}
        />
        <button
          onClick={clickHandle}
          className="w-8 h-8 dark:bg-dark-secondary bg-light-secondary rounded-lg md:hidden flex items-center justify-center cursor-pointer dark:text-dark-text text-light-text"
        >
          {isOpen ? <X size={18} /> : <TextAlignJustify size={18} />}
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
