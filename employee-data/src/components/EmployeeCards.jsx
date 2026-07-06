import cardData from "../data/employeeCards.json";
import useEmployeeData from "./hooks/useEmployeeData";

function EmployeeCards() {
  const { employees, addEmployees } = useEmployeeData(cardData);

  const handleAddCards = () => {
    addEmployees(2, "card");
  };

  return (
    <div>
      <h2>Employee Cards</h2>

      <button onClick={handleAddCards}>+ Add 2 Cards</button>

      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {employees.map((emp) => (
          <div
            key={emp.id}
            style={{
              border: "1px solid black",
              padding: "15px",
              width: "180px",
              borderRadius: "8px",
              marginTop: "10px",
            }}
          >
            <h3>{emp.name}</h3>
            <p>{emp.role}</p>
            <p>₹{emp.salary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EmployeeCards;