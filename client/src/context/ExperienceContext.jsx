import { createContext, useContext, useEffect, useState } from "react";
console.log("ExperienceContext Loaded");

export function testExport() {
  return "working";
}
const ExperienceContext = createContext();

export function ExperienceProvider({ children }) {
  const [mode, setMode] = useState(() => {
    return localStorage.getItem("experience") || "enhanced";
  });

  useEffect(() => {
    localStorage.setItem("experience", mode);
  }, [mode]);

  return (
    <ExperienceContext.Provider
      value={{
        mode,
        setMode,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience() {
  return useContext(ExperienceContext);
}