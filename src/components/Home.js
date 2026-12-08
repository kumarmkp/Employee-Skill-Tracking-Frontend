import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {

  const navigate = useNavigate();

  return (

    <div className="home">

      {/* Header */}

      <div className="topbar">

        <div className="logo">

          <div className="logo-icon">
            👥
          </div>

          <div>

            <h2>EMPLOYEE PORTAL</h2>

            <p>Skill Recommendation & Training System</p>

          </div>

        </div>

        <div className="tagline">

          🛡️ Empower Skills. Enhance Growth.

        </div>

      </div>

      {/* Hero */}

      <div className="container hero">

        <h4>Welcome to</h4>

        <h1>Employee Management Portal</h1>

        <hr
          style={{
            width: "130px",
            margin: "20px auto",
            border: "2px solid #4ea2ff",
            opacity: 1
          }}
        />

        <p>

          A complete solution for managing employees,
          tracking skills, recommending training and
          monitoring employee progress.

        </p>

      </div>

      {/* Login Cards */}

      <div className="container login-section">

        <div className="row justify-content-center">

          {/* Admin */}

          <div className="col-lg-5 mb-4">

            <div className="login-card admin">

              <div className="circle">

                👨‍💼

              </div>

              <h2 style={{color:"#0d6efd"}}>

                Administrator

              </h2>

              <p>

                Manage employees, roles, skills,
                training programs and monitor
                employee progress.

              </p>

              <button

                className="btn-login admin-btn"

                onClick={() => navigate("/admin-login")}

              >

                🔐 Admin Login →

              </button>

            </div>

          </div>

          {/* Employee */}

          <div className="col-lg-5 mb-4">

            <div className="login-card employee">

              <div className="circle">

                👩‍💻

              </div>

              <h2 style={{color:"#198754"}}>

                Employee

              </h2>

              <p>

                View profile, identify missing skills,
                receive training recommendations and
                track learning progress.

              </p>

              <button

                className="btn-login employee-btn"

                onClick={() => navigate("/employee-login")}

              >

                🔐 Employee Login →

              </button>

            </div>

          </div>

        </div>

      </div>

      {/* Features */}

      <div className="features">

        <div className="row">

          <div className="col-md-3">

            <div className="feature-box">

              <div className="feature-icon blue">

                👥

              </div>

              <div>

                <h5>Employee Management</h5>

                <p>

                  Add, edit and manage
                  employees easily.

                </p>

              </div>

            </div>

          </div>

          <div className="col-md-3">

            <div className="feature-box">

              <div className="feature-icon purple">

                🎓

              </div>

              <div>

                <h5>Skill Recommendation</h5>

                <p>

                  Detect missing skills and
                  recommend training.

                </p>

              </div>

            </div>

          </div>

          <div className="col-md-3">

            <div className="feature-box">

              <div className="feature-icon orange">

                📈

              </div>

              <div>

                <h5>Training Tracking</h5>

                <p>

                  Monitor progress and
                  employee development.

                </p>

              </div>

            </div>

          </div>

          <div className="col-md-3">

            <div className="feature-box">

              <div className="feature-icon green">

                🛡️

              </div>

              <div>

                <h5>Role Based Access</h5>

                <p>

                  Separate Admin and Employee
                  dashboards.

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Footer */}

      <div className="footer">

        © 2026 Employee Management Portal |
        Skill Recommendation & Training Tracking System

      </div>

    </div>

  );

}

export default Home;