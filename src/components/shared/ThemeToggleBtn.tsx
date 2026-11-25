import { useState } from "react";
import { Moon, Sun } from "lucide-react";

const ThemeToggleBtn = () => {
  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains("dark"),
  );

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      (document.documentElement.classList.toggle("dark", next),
        localStorage.setItem("theme", next ? "dark" : "light"));

      return next;
    });
  };
  return <button onClick={toggleTheme} className=" w-10 h-10 outline outline-muted-foreground rounded-full p-2 hover:outline-primary transition-all duration-400 hover:rotate-15">{isDark ? <Sun /> : <Moon />}</button>;
};

export default ThemeToggleBtn;
