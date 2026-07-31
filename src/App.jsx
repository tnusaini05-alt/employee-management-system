import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem("employees");
    return savedEmployees ? JSON.parse(savedEmployees) : [];
  });

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");

  const addEmployee = (e) => {
    e.preventDefault();

    if (!name || !email || !department) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      setEmployees(
        employees.map((employee) =>
          employee.id === editId
            ? {
                ...employee,
                name,
                email,
                department,
              }
            : employee
        )
      );

      setEditId(null);
    } else {
      const newEmployee = {
        id: Date.now(),
        name,
        email,
        department,
        status: "Active",
      };

      setEmployees([...employees, newEmployee]);
    }

    setName("");
    setEmail("");
    setDepartment("");
  };

  const editEmployee = (employee) => {
    setName(employee.name);
    setEmail(employee.email);
    setDepartment(employee.department);
    setEditId(employee.id);
  };

  const deleteEmployee = (id) => {
    setEmployees(
      employees.filter((employee) => employee.id !== id)
    );
  };

  const toggleStatus = (id) => {
    setEmployees(
      employees.map((employee) =>
        employee.id === id
          ? {
              ...employee,
              status:
                employee.status === "Active"
                  ? "Inactive"
                  : "Active",
            }
          : employee
      )
    );
  };

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  return (
    <div className="container">
      <h1>Employee Management System</h1>
      <p className="subtitle">Manage employees efficiently</p>

      <div className="dashboard">
        <div className="card">
          <h3>Total Employees</h3>
          <h2>{employees.length}</h2>
        </div>

        <div className="card">
          <h3>Departments</h3>
          <h2>
            {new Set(
              employees.map((emp) => emp.department)
            ).size}
          </h2>
        </div>

        <div className="card">
          <h3>Active Employees</h3>
          <h2>
            {
              employees.filter(
                (emp) => emp.status === "Active"
              ).length
            }
          </h2>
        </div>
      </div>

      <div className="form-section">
        <h2>
          {editId ? "Edit Employee" : "Add Employee"}
        </h2>

        <form onSubmit={addEmployee}>
          <input
            type="text"
            placeholder="Employee Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="">Select Department</option>
            <option>HR</option>
            <option>IT</option>
            <option>Finance</option>
            <option>Marketing</option>
          </select>

          <button type="submit">
            {editId
              ? "Update Employee"
              : "Add Employee"}
          </button>
        </form>
      </div>

      <div className="employee-list">
        <h2>Employee List</h2>

        <input
          type="text"
          placeholder="Search Employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-box"
        />

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {employees
              .filter((employee) =>
                employee.name
                  .toLowerCase()
                  .includes(search.toLowerCase())
              )
              .map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.department}</td>
                  <td>{employee.status}</td>

                  <td>
                    <button
                      type="button"
                      className="edit"
                      onClick={() =>
                        editEmployee(employee)
                      }
                    >
                      Edit
                    </button>

                    <button 
                      type="button"
                      className="active"
                      onClick={() =>
                        toggleStatus(employee.id)
                      }
                    >
                      {employee.status === "Active"
                        ? "Deactivate"
                        : "Activate"}
                    </button>

                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() =>
                        deleteEmployee(employee.id)
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;