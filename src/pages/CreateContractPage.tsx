import { useState } from "react";
import { useBlueprints } from "../store/blueprintStore";
import { useContracts } from "../store/contractStore";

export default function CreateContractPage() {
  const { blueprints } = useBlueprints();
  const { createContractFromBlueprint } = useContracts();

  const [selectedBlueprintId, setSelectedBlueprintId] = useState("");
  const [contractName, setContractName] = useState("");

  const handleCreate = () => {
    const blueprint = blueprints.find((b) => b.id === selectedBlueprintId);
    if (!blueprint || !contractName.trim()) return;

    createContractFromBlueprint(blueprint, contractName);
    setContractName("");
    setSelectedBlueprintId("");
  };

  return (
    <div>
      <h2>Create Contract</h2>

      <input
        type="text"
        placeholder="Contract name"
        value={contractName}
        onChange={(e) => setContractName(e.target.value)}
      />

       <label htmlFor="blueprint-select">Select Blueprint</label>

<select
  id="blueprint-select"
  value={selectedBlueprintId}
  onChange={(e) => setSelectedBlueprintId(e.target.value)}
>
  <option value="">-- Choose a blueprint --</option>
  {blueprints.map((bp) => (
    <option key={bp.id} value={bp.id}>
      {bp.name}
    </option>
  ))}
</select>


      <button onClick={handleCreate}>Create Contract</button>
    </div>
  );
}

