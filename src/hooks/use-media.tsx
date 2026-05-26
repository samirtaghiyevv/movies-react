import { useEffect, useState } from "react";

const useMedia = (size: number = 768) => {
  const [status, setStatus] = useState<boolean>(false);

  useEffect(() => {
    const query = window.matchMedia(`(max-width: ${size}px)`);
    setStatus(query.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setStatus(event.matches);
    };

    query.addEventListener("change", handleChange);

    return () => {
      query.removeEventListener("change", handleChange);
    };
  }, [size]);

  return status;
};

export default useMedia;
