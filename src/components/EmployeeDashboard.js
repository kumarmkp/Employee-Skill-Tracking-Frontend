import React from "react";
import Employee from "./Employee";

function EmployeeDashboard() {

    return (
        <div className="container mt-4">

            <h2 className="text-center mb-4">
                Employee Dashboard
            </h2>

            <Employee />

        </div>
    );
}

export default EmployeeDashboard;