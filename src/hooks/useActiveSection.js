import { useEffect, useState } from "react";

// Retorna o id da seção que está passando pela parte de cima da tela.
const useActiveSection = (ids) => {
  const [active, setActive] = useState("");
  const key = ids.join(",");

  useEffect(() => {
    const list = key.split(",");

    const update = () => {
      const line = window.innerHeight * 0.35;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let found = "";
      list.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) found = id;
      });
      setActive(atEnd ? list[list.length - 1] : found);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [key]);

  return active;
};

export default useActiveSection;
