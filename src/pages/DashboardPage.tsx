import { useContracts } from "../store/contractStore";
import { allowedTransitions } from "../utils/lifecycle";
import { Link } from "react-router-dom";


export default function DashboardPage() {
  const { contracts, updateContractStatus } = useContracts();

  return (
    <div>
      <h2>Contracts Dashboard</h2>

      {contracts.length === 0 ? (
        <p>No contracts created yet.</p>
      ) : (
        <table border={1} cellPadding={8}>
          <thead>
            <tr>
              <th>Contract Name</th>
              <th>Blueprint</th>
              <th>Status</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {contracts.map((c) => (
              <tr key={c.id}>
                <td><Link to={`/contract/${c.id}`}>{c.name}</Link></td>
                <td>{c.blueprintName}</td>
                <span className={`status ${c.status}`}>{c.status}</span>
                <td>{new Date(c.createdAt).toLocaleString()}</td>

                { }
                <td>
                  {allowedTransitions[c.status].map((next) => (
                    <button
                      key={next}
                      onClick={() => updateContractStatus(c.id, next)}
                    >
                      {next}
                    </button>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}


