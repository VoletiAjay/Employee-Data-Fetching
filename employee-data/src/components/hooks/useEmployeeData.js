import { useEffect, useState } from "react";

function useEmployeeData(jsonData) {
  const [employees, setEmployees] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    document.title = `Employees: ${employees.length}`;
  }, [employees]);

  const addEmployees = (count, type = "table") => {
    let newEmployees = [];

    for (let i = 0; i < count; i++) {
      if (index + i < jsonData.length) {
        newEmployees.push(jsonData[index + i]);
      } else {
        const newId = index + i + 1;

        newEmployees.push({
          id: newId,
          name: `Employee ${newId}`,
          role: type === "card" ? "Card Employee" : "New Employee",
          salary: 25000 + newId * 1000,
        });
      }
    }

    setEmployees((prevEmployees) => [...prevEmployees, ...newEmployees]);
    setIndex((prevIndex) => prevIndex + count);
  };

  return {
    employees,
    addEmployees,
  };
}

export default useEmployeeData;