import React, { useState, useEffect } from "react";
import axios from "axios";

function EmployeeForm({ loadEmployees, selectedEmployee, clearSelection }) {
  const [skills, setSkills] = useState([]);
  console.log("Skills State:", skills);

  const [employee, setEmployee] = useState({
    id: "",
    name: "",
    email: "",
    department: "",
    designation: "",
    phone: "",
    location: "",
    joiningDate: "",
    skills: [],
  });

  // Load skills
 const loadSkills = async () => {
  try {
    const response = await axios.get("http://localhost:8080/skills");

    alert("Skills Loaded Successfully!");

    console.log(response.data);

    setSkills(response.data);

  } catch (error) {
    console.error("Error loading skills:", error);

    alert("Error Loading Skills");
  }
};

  // Edit employee
  useEffect(() => {
    if (selectedEmployee) {
      setEmployee({
        ...selectedEmployee,
        skills: selectedEmployee.skills || [],
      });
    } else {
      resetForm();
    }
  }, [selectedEmployee]);

  const resetForm = () => {
    setEmployee({
      id: "",
      name: "",
      email: "",
      department: "",
      designation: "",
      phone: "",
      location: "",
      joiningDate: "",
      skills: [],
    });
  };

  // Handle text fields
  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  // Handle skill checkbox
  const handleSkillChange = (skill) => {
    const exists = employee.skills.some((s) => s.id === skill.id);

    if (exists) {
      setEmployee({
        ...employee,
        skills: employee.skills.filter((s) => s.id !== skill.id),
      });
    } else {
      setEmployee({
        ...employee,
        skills: [...employee.skills, skill],
      });
    }
  };

  // Save or Update
  const saveOrUpdateEmployee = async (e) => {
    e.preventDefault();

    try {
      if (employee.id) {
        await axios.put(
          `http://localhost:8080/employees/${employee.id}`,
          employee
        );
      } else {
        await axios.post(
          "http://localhost:8080/employees",
          employee
        );
      }

      alert("Employee Saved Successfully");

      resetForm();
      clearSelection();
      loadEmployees();

    } catch (error) {
      console.error(error);
      alert("Error Saving Employee");
    }
  };

  return (
    <div className="card shadow p-4 mb-4">
      <h3 className="text-center mb-4">
        {employee.id ? "Update Employee" : "Add Employee"}
      </h3>

      <form onSubmit={saveOrUpdateEmployee}>
        <div className="row">

          <div className="col-md-6 mb-3">
            <label>Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={employee.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={employee.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Department</label>
            <input
              type="text"
              name="department"
              className="form-control"
              value={employee.department}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Designation</label>
            <input
              type="text"
              name="designation"
              className="form-control"
              value={employee.designation}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              className="form-control"
              value={employee.phone}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Location</label>
            <input
              type="text"
              name="location"
              className="form-control"
              value={employee.location}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Joining Date</label>
            <input
              type="date"
              name="joiningDate"
              className="form-control"
              value={employee.joiningDate || ""}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-12 mb-3">
            <label className="fw-bold">Skills</label>

            <div className="mt-2">

              {skills.length === 0 ? (
                <p className="text-danger">No Skills Found</p>
              ) : (
                skills.map((skill) => (
                  <div
                    className="form-check form-check-inline"
                    key={skill.id}
                  >
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value={skill.id}
                      checked={employee.skills.some(
                        (s) => s.id === skill.id
                      )}
                      onChange={() => handleSkillChange(skill)}
                    />

                    <label className="form-check-label">
                      {skill.skillName}
                    </label>
                  </div>
                ))
              )}

            </div>

          </div>

        </div>

        <button className="btn btn-success mt-3">
          {employee.id ? "Update Employee" : "Save Employee"}
        </button>
      </form>
    </div>
  );
}

export default EmployeeForm;