
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Employee from "./Employee";
import PdfReport from "./PdfReport";

function AdminDashboard() {

  const [activeMenu, setActiveMenu] = useState("add");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navigate = useNavigate();

  const menuStyle = (menu) => ({
    cursor: "pointer",
    padding: "14px 12px",
    marginBottom: "8px",
    borderRadius: "8px",
    backgroundColor:
      activeMenu === menu ? "#2563eb" : "transparent",
    color: "#ffffff",
    fontWeight: activeMenu === menu ? "600" : "400",
    transition: "all 0.2s ease"
  });

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">

      <Navbar />

      <div className="d-flex flex-grow-1">

        {/* SIDEBAR */}
        <div
          className="bg-dark text-white p-3"
          style={{
            width: sidebarOpen ? "250px" : "0px",
            minWidth: sidebarOpen ? "250px" : "0px",
            transition: "all 0.3s ease",
            overflow: "hidden"
          }}
        >

          {sidebarOpen && (
            <>
              <h5 className="text-center mb-4 mt-2">
                Admin Dashboard
              </h5>

              <hr />

              {/* EMPLOYEE LIST */}
              <div
                style={menuStyle("employees")}
                onClick={() => setActiveMenu("employees")}
              >
                <span className="me-2">👥</span>
                Employee List
              </div>

              {/* PDF REPORT GENERATOR */}
              <div
                style={menuStyle("reports")}
                onClick={() => setActiveMenu("reports")}
              >
                <span className="me-2">📄</span>
                PDF Report Generator
              </div>

              {/* TRAINING PROGRESS */}
              <div
                style={menuStyle("training")}
                onClick={() => navigate("/training-progress")}
              >
                <span className="me-2">📊</span>
                Training Progress
              </div>

            </>
          )}

        </div>

        {/* MAIN CONTENT */}
        <div className="flex-grow-1" style={{ minWidth: 0 }}>

          {/* TOP HEADER */}
          <div className="bg-white shadow-sm p-3 d-flex align-items-center">

            <button
              type="button"
              className="btn btn-dark me-3"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              ☰
            </button>

            <h5 className="mb-0">Admin Panel</h5>

          </div>

          {/* DASHBOARD CONTENT */}
          <div className="p-3">

            {/* DEFAULT ADD EMPLOYEE FORM */}
            {activeMenu === "add" && (
              <Employee view="form" />
            )}

            {/* EMPLOYEE LIST */}
            {activeMenu === "employees" && (
              <Employee
                view="list"
                onAddNewEmployee={() => setActiveMenu("add")}
              />
            )}

            {/* PDF REPORT GENERATOR */}
            {activeMenu === "reports" && (
              <PdfReport />
            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;
