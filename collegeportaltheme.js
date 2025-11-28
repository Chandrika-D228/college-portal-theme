import React, { createContext, useState, useContext } from "react";

// 1. Create ThemeContext
const ThemeContext = createContext();

// 2. Create Provider Component
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div style={{
        backgroundColor: theme === "light" ? "white" : "black",
        color: theme === "light" ? "black" : "white",
        minHeight: "100vh",
        padding: "20px"
      }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

// 3. App Component
const App = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div>
      <h1>KL Student Portal</h1>
      <p>Current Theme: {theme}</p>

      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
};

// 4. Export final wrapped component
export default function FinalApp() {
  return (
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
}
