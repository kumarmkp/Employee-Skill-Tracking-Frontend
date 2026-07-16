import React, { useEffect, useState } from "react";
import axios from "axios";
import EmployeeForm from "./EmployeeForm";

function Employee() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    const response = await axios.get("http://localhost:8080/employees");
    setEmployees(response.data);
  };

  const editEmployee = (employee) => {
    setSelectedEmployee(employee);
  };

  const clearSelection = () => {
    setSelectedEmployee(null);
  };

  const deleteEmployee = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      await axios.delete(`http://localhost:8080/employees/${id}`);
      loadEmployees();
    }
  };

  return (
    <div className="container mt-4">

      <h1 className="text-center text-primary mb-4">
        Employee Management System
      </h1>

      <EmployeeForm
        loadEmployees={loadEmployees}
        selectedEmployee={selectedEmployee}
        clearSelection={clearSelection}
      />

      <hr />

      <div className="d-flex justify-content-between mb-3">
        <h3>Employee List</h3>

        <input
          type="text"
          className="form-control w-25"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <table className="table table-bordered table-striped table-hover">

        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Phone</th>
            <th>Location</th>
            <th>Joining Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {employees
            .filter((employee) => {
              const value = search.toLowerCase();

              return (
                employee.name?.toLowerCase().includes(value) ||
                employee.email?.toLowerCase().includes(value) ||
                employee.department?.toLowerCase().includes(value)
              );
            })
            .map((employee) => (

              <tr key={employee.id}>

                <td>{employee.id}</td>
                <td>{employee.name}</td>
                <td>{employee.email}</td>
                <td>{employee.department}</td>
                <td>{employee.designation}</td>
                <td>{employee.phone}</td>
                <td>{employee.location}</td>
                <td>{employee.joiningDate}</td>

                <td>

                  <button
                    className="btn btn-warning btn-sm"
                    onClick={() => editEmployee(employee)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm ms-2"
                    onClick={() => deleteEmployee(employee.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

        </tbody>

      </table>

    </div>
  );
}

export default Employee;