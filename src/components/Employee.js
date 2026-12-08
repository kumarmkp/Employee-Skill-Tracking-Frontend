
import React, { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config";
import EmployeeForm from "./EmployeeForm";

function Employee({ view = "all", onAddNewEmployee }) {

  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [search, setSearch] = useState("");
  const [recommendation, setRecommendation] = useState(null);

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isAdmin = user?.role === "ADMIN";

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/employees`
      );
      setEmployees(response.data);
    } catch (error) {
      console.log("Error loading employees:", error);
    }
  };

  const editEmployee = (employee) => {
    setSelectedEmployee(employee);
  };

  const clearSelection = () => {
    setSelectedEmployee(null);
  };

  const deleteEmployee = async (id) => {
    if (window.confirm("Delete this employee?")) {
      try {
        await axios.delete(
          `${API_BASE_URL}/employees/${id}`
        );
        await loadEmployees();
      } catch (error) {
        console.log("Error deleting employee:", error);
      }
    }
  };

  const getRecommendation = async (id) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/employees/${id}/recommend-skills`
      );
      setRecommendation(response.data);
    } catch (error) {
      console.log("Error getting recommendation:", error);
    }
  };

  // ADD EMPLOYEE VIEW
  if (view === "form") {
    return (
      <div className="container-fluid p-3">
        <div className="card shadow border-0">
          <div
            className="card-header text-white"
            style={{
              background: "linear-gradient(90deg,#0f4c81,#2563eb)"
            }}
          >
            <h4 className="mb-0">Add Employee</h4>
          </div>

          <div className="card-body">
            {isAdmin ? (
              <EmployeeForm
                loadEmployees={loadEmployees}
                selectedEmployee={selectedEmployee}
                clearSelection={clearSelection}
              />
            ) : (
              <p className="text-danger">
                Admin access is required to add employees.
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // EMPLOYEE LIST VIEW
  if (view === "list") {
    return (
      <div className="container-fluid p-3">

        <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
          <h3 className="fw-bold mb-0">Employee List</h3>

          <div className="d-flex gap-2 flex-wrap">

            {isAdmin && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={onAddNewEmployee}
              >
                + Add New Employee
              </button>
            )}

            <input
              type="text"
              className="form-control"
              style={{ width: "300px", maxWidth: "100%" }}
              placeholder="Search Employee..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>
        </div>

        <div className="row mb-4">

          <div className="col-md-4 mb-3">
            <div className="card shadow border-0">
              <div className="card-body text-center">
                <h5>Total Employees</h5>
                <h2 className="text-primary">
                  {employees.length}
                </h2>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow border-0">
              <div className="card-body text-center">
                <h5>Departments</h5>
                <h2 className="text-success">
                  {new Set(
                    employees.map(emp => emp.department)
                  ).size}
                </h2>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow border-0">
              <div className="card-body text-center">
                <h5>Total Skills</h5>
                <h2 className="text-warning">
                  {employees.reduce(
                    (count, emp) =>
                      count + (emp.skills?.length || 0),
                    0
                  )}
                </h2>
              </div>
            </div>
          </div>

        </div>

        <div className="card shadow-lg border-0">

          <div className="card-header bg-dark text-white">
            <h4 className="mb-0">Employee Records</h4>
          </div>

          <div className="card-body table-responsive">

            <table className="table table-hover table-bordered align-middle">

              <thead className="table-primary">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Role</th>
                  <th>Designation</th>
                  <th>Phone</th>
                  <th>Location</th>
                  <th>Joining Date</th>
                  <th>Skills</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {employees
                  .filter(emp =>
                    (emp.name || "").toLowerCase().includes(search.toLowerCase()) ||
                    (emp.email || "").toLowerCase().includes(search.toLowerCase()) ||
                    (emp.department || "").toLowerCase().includes(search.toLowerCase())
                  )
                  .map(employee => (

                    <tr key={employee.id}>

                      <td>{employee.id}</td>
                      <td>{employee.name}</td>
                      <td>{employee.email}</td>
                      <td>{employee.department}</td>
                      <td>{employee.role}</td>
                      <td>{employee.designation}</td>
                      <td>{employee.phone}</td>
                      <td>{employee.location}</td>
                      <td>{employee.joiningDate}</td>

                      <td>
                        {employee.skills?.length > 0
                          ? employee.skills
                              .map(skill => skill.skillName)
                              .join(", ")
                          : "No Skills"}
                      </td>

                      <td style={{ minWidth: "150px" }}>

                        {isAdmin && (
                          <>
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
                          </>
                        )}

                        <button
                          className="btn btn-info btn-sm ms-2"
                          onClick={() => getRecommendation(employee.id)}
                        >
                          Recommend
                        </button>

                      </td>

                    </tr>

                  ))}

                {employees.filter(emp =>
                  (emp.name || "").toLowerCase().includes(search.toLowerCase()) ||
                  (emp.email || "").toLowerCase().includes(search.toLowerCase()) ||
                  (emp.department || "").toLowerCase().includes(search.toLowerCase())
                ).length === 0 && (
                  <tr>
                    <td colSpan="11" className="text-center">
                      No employees found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>
        </div>

        {recommendation && (
          <div className="card shadow-lg mt-4 border-0">

            <div className="card-header bg-success text-white">
              <h4 className="mb-0">🎯 Skill Recommendation</h4>
            </div>

            <div className="card-body">

              <p>
                <b>Employee:</b> {recommendation.employeeName}
              </p>

              <p>
                <b>Role:</b> {recommendation.role}
              </p>

              <p>
                <b>Current Skills:</b>{" "}
                {recommendation.employeeSkills?.length > 0
                  ? recommendation.employeeSkills.join(", ")
                  : "No Skills"}
              </p>

              <p>
                <b>Missing Skills:</b>{" "}
                {recommendation.missingSkills?.length > 0
                  ? recommendation.missingSkills.join(", ")
                  : "No Missing Skills 🎉"}
              </p>

            </div>
          </div>
        )}

        {/* EDIT EMPLOYEE FORM */}
        {selectedEmployee && isAdmin && (
          <div className="card shadow border-0 mt-4">
            <div className="card-header bg-warning">
              <h4 className="mb-0">Edit Employee</h4>
            </div>

            <div className="card-body">
              <EmployeeForm
                loadEmployees={loadEmployees}
                selectedEmployee={selectedEmployee}
                clearSelection={clearSelection}
              />
            </div>
          </div>
        )}

      </div>
    );
  }

  // DEFAULT VIEW FOR OTHER EXISTING USAGE
  return (
    <div className="container-fluid p-4">
      <EmployeeForm
        loadEmployees={loadEmployees}
        selectedEmployee={selectedEmployee}
        clearSelection={clearSelection}
      />
    </div>
  );
}

export default Employee;
