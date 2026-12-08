
import React, { useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config";

function PdfReport() {

    const [reportType, setReportType] = useState("employees");
    const [employeeId, setEmployeeId] = useState("");
    const [department, setDepartment] = useState("");
    const [role, setRole] = useState("");
    const [loading, setLoading] = useState(false);

    const downloadPDF = async () => {

        let endpoint = "";

        if (reportType === "employees") {
            endpoint = "employees";
        } else if (reportType === "skill-gaps") {
            endpoint = "skill-gaps";
        } else {
            endpoint = "training-progress";
        }

        try {

            setLoading(true);

            const params = {};

            if (employeeId.trim()) {
                params.employeeId = employeeId.trim();
            }

            if (department.trim()) {
                params.department = department.trim();
            }

            if (role.trim()) {
                params.role = role.trim();
            }

            const response = await axios.get(
                `${API_BASE_URL}/reports/${endpoint}/pdf`,
                {
                    params: params,
                    responseType: "blob"
                }
            );

            const blob = new Blob(
                [response.data],
                { type: "application/pdf" }
            );

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;

            link.download =
                endpoint.replace(/-/g, "_") + "_Report.pdf";

            document.body.appendChild(link);

            link.click();

            document.body.removeChild(link);

            window.URL.revokeObjectURL(url);

            alert("PDF downloaded successfully!");

        } catch (error) {

            console.error("PDF Download Error:", error);

            alert("Unable to generate PDF report. Please try again.");

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="card shadow p-4 mt-4 mb-4">

            <h3 className="text-center mb-4">
                PDF Report Generation
            </h3>

            <p className="text-muted text-center">
                Generate and download employee reports in PDF format.
            </p>

            <div className="row">

                {/* Report Type */}

                <div className="col-md-6 mb-3">

                    <label className="form-label">
                        Select Report Type
                    </label>

                    <select
                        className="form-select"
                        value={reportType}
                        onChange={(e) =>
                            setReportType(e.target.value)
                        }
                    >

                        <option value="employees">
                            Employee Skill Details Report
                        </option>

                        <option value="skill-gaps">
                            Employee Skill Gap Report
                        </option>

                        <option value="training-progress">
                            Training Progress Report
                        </option>

                    </select>

                </div>

                {/* Employee ID */}

                <div className="col-md-6 mb-3">

                    <label className="form-label">
                        Employee ID (Optional)
                    </label>

                    <input
                        type="number"
                        className="form-control"
                        placeholder="Enter Employee ID"
                        min="1"
                        value={employeeId}
                        onChange={(e) =>
                            setEmployeeId(e.target.value)
                        }
                    />

                </div>

                {/* Department */}

                <div className="col-md-6 mb-3">

                    <label className="form-label">
                        Department (Optional)
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Department"
                        value={department}
                        onChange={(e) =>
                            setDepartment(e.target.value)
                        }
                    />

                </div>

                {/* Role */}

                <div className="col-md-6 mb-3">

                    <label className="form-label">
                        Role (Optional)
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Role"
                        value={role}
                        onChange={(e) =>
                            setRole(e.target.value)
                        }
                    />

                </div>

            </div>

            {/* Download Button */}

            <div className="text-center mt-3">

                <button
                    type="button"
                    className="btn btn-primary px-5"
                    onClick={downloadPDF}
                    disabled={loading}
                >

                    {loading
                        ? "Generating PDF..."
                        : "Download PDF"}

                </button>

            </div>

        </div>

    );

}

export default PdfReport;
