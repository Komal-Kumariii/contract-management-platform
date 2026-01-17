import React, { createContext, useContext, useEffect, useState } from "react";
import type { Contract } from "../types/contract";
import type { Blueprint } from "../types/blueprint";

interface ContractContextType {
  contracts: Contract[];
  createContractFromBlueprint: (
    blueprint: Blueprint,
    contractName: string
  ) => void;
  updateContractStatus: (id: string, status: Contract["status"]) => void;
  updateContractField: (
    contractId: string,
    fieldId: string,
    value: string | boolean
  ) => void;
}

const ContractContext = createContext<ContractContextType | undefined>(
  undefined
);

export const ContractProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [contracts, setContracts] = useState<Contract[]>(() => {
    const stored = localStorage.getItem("contracts");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("contracts", JSON.stringify(contracts));
  }, [contracts]);

 
  const createContractFromBlueprint = (
    blueprint: Blueprint,
    contractName: string
  ) => {
    const newContract: Contract = {
      id: crypto.randomUUID(),
      name: contractName,
      blueprintId: blueprint.id,
      blueprintName: blueprint.name,
      status: "CREATED",
      fields: blueprint.fields.map((f) => ({ ...f })),
      createdAt: new Date().toISOString(),
    };

    setContracts((prev) => [...prev, newContract]);
  };

   
  const updateContractStatus = (
    id: string,
    status: Contract["status"]
  ) => {
    setContracts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
  };

  const updateContractField = (
  contractId: string,
  fieldId: string,
  value: string | boolean
) => {
  setContracts((prev) =>
    prev.map((contract) =>
      contract.id === contractId
        ? {
            ...contract,
            fields: contract.fields.map((field) =>
              field.id === fieldId
                ? { ...field, value }
                : field
            ),
          }
        : contract
    )
  );
};

  
  return (
    <ContractContext.Provider
       value={{
    contracts,
    createContractFromBlueprint,
    updateContractStatus,
    updateContractField,
  }}
    >
      {children}
    </ContractContext.Provider>
  );
};

export const useContracts = () => {
  const context = useContext(ContractContext);
  if (!context) {
    throw new Error("useContracts must be used within ContractProvider");
  }
  return context;
};

