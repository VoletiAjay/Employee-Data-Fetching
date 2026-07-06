import tableData from "../data/employeeTable.json";
import useEmployeeData from "./hooks/useEmployeeData";

function EmployeeTable() {
  const { employees, addEmployees } = useEmployeeData(tableData);

  const handleAddRows = () => {
    if (employees.length === 0) {
      addEmployees(10);
    } else {
      addEmployees(10);
    }
  };

  return (
    <div>
      <h2>Employee Table</h2>

      <button onClick={handleAddRows}>+ Add Row Data</button>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Role</th>
            <th>Salary</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.role}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;