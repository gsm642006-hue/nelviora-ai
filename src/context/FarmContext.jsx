
import { createContext, useContext, useEffect, useState } from "react";

const FarmContext = createContext(null);

const STORAGE_KEY = "nelviora_farms";

export function FarmProvider({ children }) {
  const [farms, setFarms] = useState(() => {
    try {
      const savedFarms = localStorage.getItem(STORAGE_KEY);
      return savedFarms ? JSON.parse(savedFarms) : [];
    } catch (error) {
      console.error("Could not load saved farms:", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(farms));
    } catch (error) {
      console.error("Could not save farms:", error);
    }
  }, [farms]);

  return (
    <FarmContext.Provider value={{ farms, setFarms }}>
      {children}
    </FarmContext.Provider>
  );
}

export function useFarm() {
  const context = useContext(FarmContext);

  if (!context) {
    throw new Error("useFarm must be used inside FarmProvider");
  }

  return context;
}
