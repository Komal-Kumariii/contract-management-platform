import React, { createContext, useContext, useEffect, useState } from "react";
import type { Blueprint } from "../types/blueprint";

interface BlueprintContextType {
  blueprints: Blueprint[];
  addBlueprint: (blueprint: Blueprint) => void;
  addFieldToBlueprint: (blueprintId: string, field: any) => void;
}


const BlueprintContext = createContext<BlueprintContextType | undefined>(
  undefined
);

export const BlueprintProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [blueprints, setBlueprints] = useState<Blueprint[]>(() => {
    const stored = localStorage.getItem("blueprints");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("blueprints", JSON.stringify(blueprints));
  }, [blueprints]);

  const addBlueprint = (blueprint: Blueprint) => {
    setBlueprints((prev) => [...prev, blueprint]);
  };

  const addFieldToBlueprint = (blueprintId: string, field: any) => {
  setBlueprints((prev) =>
    prev.map((bp) =>
      bp.id === blueprintId
        ? { ...bp, fields: [...bp.fields, field] }
        : bp
    )
  );
};


  return (
     <BlueprintContext.Provider
  value={{ blueprints, addBlueprint, addFieldToBlueprint }}
>
      {children}
    </BlueprintContext.Provider>
  );
};

export const useBlueprints = () => {
  const context = useContext(BlueprintContext);
  if (!context) {
    throw new Error("useBlueprints must be used within BlueprintProvider");
  }
  return context;
};
 