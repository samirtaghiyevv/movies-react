import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Logo = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (document.documentElement.classList.contains("dark")) {
      setIsDark(true);
    } else {
      setIsDark(false);
    }
  });

  return (
    <Link to="/" className="flex grow-0 items-center gap-1 relative">
      <img
        src={isDark ? "/images/logo-dark.png" : "/images/logo-light.png"}
        className="sm:w-5 w-8 sm:absolute -right-5 top-0"
        alt="Logo"
      />
      <span className="hidden sm:inline-block text-4xl font-bold font-logo tracking-widest">
        Movies
      </span>
    </Link>
  );
};

export default Logo;
