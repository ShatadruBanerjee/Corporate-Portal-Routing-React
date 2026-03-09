function Employees() {
  const employees = [
    { id: 101, name: "Shatadru" },
    { id: 102, name: "Sayan" },
    { id: 103, name: "Rishav" }
  ];
  return (
    <div>
      <h2>Employees</h2>
      <ul>
        {employees.map(emp => (
          <li key={emp.id}>
            {emp.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Employees;