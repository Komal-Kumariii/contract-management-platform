import { useState } from "react";
import { useBlueprints } from "../store/blueprintStore";
import type { BlueprintField, FieldType } from "../types/blueprint";
import "../styles/blueprint.css";


export default function BlueprintPage() {
  const { blueprints, addBlueprint, addFieldToBlueprint } = useBlueprints();
  const [name, setName] = useState("");

  const handleCreateBlueprint = () => {
    if (!name.trim()) return;

    addBlueprint({
      id: crypto.randomUUID(),
      name,
      fields: [],
      createdAt: new Date().toISOString(),
    });

    setName("");
  };

const defaultLabels: Record<FieldType, string> = {
  text: "Client Name",
  date: "Contract Start Date",
  checkbox: "Accepted Terms",
  signature: "Authorized Signature",
};


  const handleAddField = (blueprintId: string, type: FieldType) => {
  const newField: BlueprintField = {
    id: crypto.randomUUID(),
    type,
    label: defaultLabels[type],
    x: 50,
    y: 50,
  };

  addFieldToBlueprint(blueprintId, newField);
};



  return (
    <div>
      <h2>Blueprint Builder</h2>

      <input
        type="text"
        placeholder="Blueprint name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleCreateBlueprint}>Create Blueprint</button>

      <hr />

      {blueprints.map((bp) => (
         <div key={bp.id} className="blueprint-container">

          <h3>{bp.name}</h3>

           <div className="field-buttons">

            <button onClick={() => handleAddField(bp.id, "text")}>Text</button>
            <button onClick={() => handleAddField(bp.id, "date")}>Date</button>
            <button onClick={() => handleAddField(bp.id, "checkbox")}>
              Checkbox
            </button>
            <button onClick={() => handleAddField(bp.id, "signature")}>
              Signature
            </button>
          </div>

          <ul>
            {bp.fields.map((field) => (
              <li key={field.id} className="field-item">
                {field.label} ({field.type})
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}


