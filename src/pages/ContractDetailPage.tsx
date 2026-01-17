import { useParams } from "react-router-dom";
import { useContracts } from "../store/contractStore";

export default function ContractDetailPage() {
  const { id } = useParams();
  const { contracts, updateContractField  } = useContracts();

  const contract = contracts.find((c) => c.id === id);

  if (!contract) {
    return <p>Contract not found.</p>;
  }

  const isLockedOrRevoked =
    contract.status === "LOCKED" || contract.status === "REVOKED";

  return (
    <div>
      <h2>{contract.name}</h2>
      <p>
        <strong>Status:</strong> {contract.status}
      </p>

      <h3>Fields</h3>

      <ul>
        {contract.fields.map((field) => (
           <li key={field.id}>
  <label htmlFor={field.id}>{field.label}</label>

  {field.type === "checkbox" ? (
    <input
      id={field.id}
      type="checkbox"
      checked={Boolean(field.value)}
      disabled={isLockedOrRevoked}
      onChange={(e) =>
       updateContractField(contract.id, field.id, e.target.checked)
  }
    />
  ) : (
    <input
     id={field.id}
     type={field.type === "date" ? "date" : "text"}
     value={String(field.value ?? "")}
     disabled={isLockedOrRevoked}
     onChange={(e) =>
      updateContractField(contract.id, field.id, e.target.value)
  }
    />
  )}
</li>

        ))}
      </ul>

      {isLockedOrRevoked && (
        <p>This contract can no longer be edited.</p>
      )}
    </div>
  );
}

