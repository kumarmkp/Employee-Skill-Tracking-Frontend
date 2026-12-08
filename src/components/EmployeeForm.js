
import React, { useState, useEffect } from "react";
import axios from "axios";
import API_BASE_URL from "../config";

function EmployeeForm({ loadEmployees, selectedEmployee, clearSelection }) {

  const [skills, setSkills] = useState([]);
  const [skillSearch, setSkillSearch] = useState("");
  const [expandedCategory, setExpandedCategory] = useState(null);

  const departments = [
    "IT", "Testing", "HR", "Finance", "Administration"
  ];

  const roles = [
    "Developer",
    "Backend Developer",
    "Frontend Developer",
    "Full Stack Developer",
    "Java Developer",
    "React Developer",
    "Tester",
    "Manual Tester",
    "Automation Tester",
    "DevOps Engineer",
    "Database Administrator",
    "UI/UX Designer"
  ];

  const designations = [
    "Developer",
    "Software Developer",
    "Senior Developer",
    "Tester",
    "QA Engineer",
    "Automation Test Engineer",
    "DevOps Engineer",
    "Team Lead",
    "Technical Lead",
    "Project Manager"
  ];

  const [employee, setEmployee] = useState({
    id: "",
    name: "",
    email: "",
    department: "",
    role: "",
    designation: "",
    phone: "",
    location: "",
    joiningDate: "",
    skills: []
  });

  // Load skills from backend
  const loadSkills = async () => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/skills`
      );

      setSkills(response.data);

    } catch (error) {
      console.error("Error loading skills:", error);
      alert("Unable to load skills.");
    }
  };

  useEffect(() => {
    loadSkills();
  }, []);

  // Reset form
  const resetForm = () => {
    setEmployee({
      id: "",
      name: "",
      email: "",
      department: "",
      role: "",
      designation: "",
      phone: "",
      location: "",
      joiningDate: "",
      skills: []
    });

    setSkillSearch("");
    setExpandedCategory(null);
  };

  // Load selected employee for editing
  useEffect(() => {
    if (selectedEmployee) {
      setEmployee({
        id: selectedEmployee.id || "",
        name: selectedEmployee.name || "",
        email: selectedEmployee.email || "",
        department: selectedEmployee.department || "",
        role: selectedEmployee.role || "",
        designation: selectedEmployee.designation || "",
        phone: selectedEmployee.phone || "",
        location: selectedEmployee.location || "",
        joiningDate: selectedEmployee.joiningDate || "",
        skills: selectedEmployee.skills || []
      });
    } else {
      resetForm();
    }
  }, [selectedEmployee]);

  // Handle normal input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setEmployee(previous => ({
      ...previous,
      [name]: value
    }));
  };

  // Handle skill selection
  const handleSkillChange = (skill) => {
    setEmployee(previous => {
      const exists = previous.skills.some(
        s => String(s.id) === String(skill.id)
      );

      return {
        ...previous,
        skills: exists
          ? previous.skills.filter(
              s => String(s.id) !== String(skill.id)
            )
          : [...previous.skills, skill]
      };
    });
  };

  // Remove selected skill
  const removeSkill = (skillId) => {
    setEmployee(previous => ({
      ...previous,
      skills: previous.skills.filter(
        s => String(s.id) !== String(skillId)
      )
    }));
  };

  // Map database categories to display categories
  const getSkillCategory = (skill) => {
    const category = skill.category?.trim().toLowerCase();

    if (category === "programming") {
      return "Programming Languages";
    }

    if (category === "frontend") {
      return "Frontend Development";
    }

    if (category === "backend") {
      return "Backend Development";
    }

    if (category === "database") {
      return "Database Management";
    }

    if (category === "testing") {
      return "Software Testing";
    }

    if (category === "devops" || category === "cloud") {
      return "DevOps & Cloud";
    }

    return "Other Skills";
  };

  // Search skills
  const filteredSkills = skills.filter(skill =>
    skill.skillName?.toLowerCase().includes(
      skillSearch.trim().toLowerCase()
    )
  );

  // Group skills using database categories
  const groupedSkills = {};

  filteredSkills.forEach(skill => {
    const category = getSkillCategory(skill);

    if (!groupedSkills[category]) {
      groupedSkills[category] = [];
    }

    groupedSkills[category].push(skill);
  });

  // Display categories in a fixed order
  const categoryOrder = [
    "Programming Languages",
    "Frontend Development",
    "Backend Development",
    "Database Management",
    "Software Testing",
    "DevOps & Cloud",
    "Other Skills"
  ];

  const sortedCategories = categoryOrder.filter(
    category => groupedSkills[category]?.length > 0
  );

  // Expand or collapse category
  const toggleCategory = (category) => {
    setExpandedCategory(previous =>
      previous === category ? null : category
    );
  };

  // Preserve existing values while editing
  const getOptions = (options, currentValue) => {
    if (currentValue && !options.includes(currentValue)) {
      return [currentValue, ...options];
    }

    return options;
  };

  // Save or update employee
  const saveOrUpdateEmployee = async (e) => {
    e.preventDefault();

    try {
      if (employee.id) {
        await axios.put(
          `${API_BASE_URL}/employees/${employee.id}`,
          { ...employee }
        );
      } else {
        const newEmployee = { ...employee };
        delete newEmployee.id;

        await axios.post(
          `${API_BASE_URL}/employees`,
          newEmployee
        );
      }

      alert("Employee Saved Successfully!");

      resetForm();
      clearSelection();
      loadEmployees();

    } catch (error) {
      console.error("Error saving employee:", error);

      alert(
        error.response?.data?.message ||
        "Error Saving Employee"
      );
    }
  };

  return (
    <div className="card shadow p-4 mb-4">

      <h3 className="text-center mb-4">
        {employee.id ? "Update Employee" : "Add Employee"}
      </h3>

      <form onSubmit={saveOrUpdateEmployee}>

        <div className="row">

          {/* Employee Name */}
          <div className="col-md-6 mb-3">
            <label className="form-label fw-bold">
              Employee Name
            </label>

            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter employee name"
              value={employee.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="col-md-6 mb-3">
            <label className="form-label fw-bold">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter email address"
              value={employee.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Department */}
          <div className="col-md-6 mb-3">
            <label className="form-label fw-bold">
              Department
            </label>

            <select
              name="department"
              className="form-select"
              value={employee.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>

              {getOptions(departments, employee.department).map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Role */}
          <div className="col-md-6 mb-3">
            <label className="form-label fw-bold">
              Role / Technical Specialization
            </label>

            <select
              name="role"
              className="form-select"
              value={employee.role}
              onChange={handleChange}
              required
            >
              <option value="">Select Role</option>

              {getOptions(roles, employee.role).map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Designation */}
          <div className="col-md-6 mb-3">
            <label className="form-label fw-bold">
              Designation / Job Title
            </label>

            <select
              name="designation"
              className="form-select"
              value={employee.designation}
              onChange={handleChange}
            >
              <option value="">Select Designation</option>

              {getOptions(designations, employee.designation).map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Phone */}
          <div className="col-md-6 mb-3">
            <label className="form-label fw-bold">
              Phone Number
            </label>

            <input
              type="text"
              name="phone"
              className="form-control"
              placeholder="Enter phone number"
              value={employee.phone}
              onChange={handleChange}
            />
          </div>

          {/* Location */}
          <div className="col-md-6 mb-3">
            <label className="form-label fw-bold">
              Location
            </label>

            <input
              type="text"
              name="location"
              className="form-control"
              placeholder="Enter employee location"
              value={employee.location}
              onChange={handleChange}
            />
          </div>

          {/* Joining Date */}
          <div className="col-md-6 mb-3">
            <label className="form-label fw-bold">
              Joining Date
            </label>

            <input
              type="date"
              name="joiningDate"
              className="form-control"
              value={employee.joiningDate || ""}
              onChange={handleChange}
            />
          </div>

          {/* Employee Skills */}
          <div className="col-md-12 mb-3">

            <div className="d-flex justify-content-between align-items-center mb-2">

              <div>
                <h5 className="fw-bold mb-0">
                  Employee Skills
                </h5>

                <small className="text-muted">
                  Search and select employee skills
                </small>
              </div>

              <span className="badge bg-primary">
                {employee.skills.length} Selected
              </span>

            </div>

            {/* Search */}
            <input
              type="text"
              className="form-control form-control-sm mb-2"
              placeholder="Search skills..."
              value={skillSearch}
              onChange={(e) => setSkillSearch(e.target.value)}
            />

            {/* Selected Skills */}
            <div className="d-flex flex-wrap gap-2 mb-3">

              {employee.skills.length === 0 ? (
                <small className="text-muted">
                  No skills selected.
                </small>
              ) : (
                employee.skills.map(skill => (
                  <span
                    key={skill.id}
                    className="badge bg-primary d-inline-flex align-items-center p-2"
                  >
                    {skill.skillName}

                    <button
                      type="button"
                      className="btn-close btn-close-white ms-2"
                      style={{ fontSize: "8px" }}
                      aria-label={`Remove ${skill.skillName}`}
                      onClick={() => removeSkill(skill.id)}
                    />
                  </span>
                ))
              )}

            </div>

            {/* Skill Categories */}
            <div className="border rounded">

              {skills.length === 0 ? (
                <p className="text-danger p-3 mb-0">
                  No skills found. Please check your Skills database.
                </p>
              ) : filteredSkills.length === 0 ? (
                <p className="text-muted p-3 mb-0">
                  No matching skills found.
                </p>
              ) : (
                sortedCategories.map(category => (

                  <div key={category}>

                    <button
                      type="button"
                      className="btn btn-light btn-sm w-100 d-flex justify-content-between align-items-center text-start rounded-0 border-bottom py-2 px-3"
                      onClick={() => toggleCategory(category)}
                    >

                      <span className="fw-semibold">
                        {category}

                        <span className="badge bg-secondary ms-2">
                          {groupedSkills[category].length}
                        </span>
                      </span>

                      <span>
                        {expandedCategory === category ? "−" : "+"}
                      </span>

                    </button>

                    {expandedCategory === category && (
                      <div className="row px-3 py-2">

                        {groupedSkills[category].map(skill => (
                          <div
                            className="col-md-4 col-sm-6 mb-2"
                            key={skill.id}
                          >

                            <div className="form-check">

                              <input
                                className="form-check-input"
                                type="checkbox"
                                id={`skill-${skill.id}`}
                                checked={employee.skills.some(
                                  s => String(s.id) === String(skill.id)
                                )}
                                onChange={() => handleSkillChange(skill)}
                              />

                              <label
                                className="form-check-label"
                                htmlFor={`skill-${skill.id}`}
                              >
                                {skill.skillName}
                              </label>

                            </div>

                          </div>
                        ))}

                      </div>
                    )}

                  </div>

                ))
              )}

            </div>

          </div>

        </div>

        {/* Buttons */}
        <div className="text-center mt-3">

          <button
            type="submit"
            className="btn btn-success px-5"
          >
            {employee.id ? "Update Employee" : "Save Employee"}
          </button>

          {employee.id && (
            <button
              type="button"
              className="btn btn-secondary ms-2"
              onClick={() => {
                resetForm();
                clearSelection();
              }}
            >
              Cancel
            </button>
          )}

        </div>

      </form>

    </div>
  );
}

export default EmployeeForm;
