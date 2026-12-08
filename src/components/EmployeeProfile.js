import React, { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config";

function EmployeeProfile() {

  const [employee, setEmployee] = useState(null);
  const [recommendation, setRecommendation] = useState(null);

  const [progressData, setProgressData] = useState({});

 // eslint-disable-next-line react-hooks/exhaustive-deps
useEffect(() => {

  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.employeeId) {

    const loadData = async () => {

      await loadEmployee(user.employeeId);
      await loadRecommendations(user.employeeId);

    };

    loadData();

  }

}, []);
  const loadEmployee = async (id) => {

    try {

      const response = await axios.get(
        `${API_BASE_URL}/employees/${id}`
      );

      setEmployee(response.data);

    } catch (error) {

      console.log(error);

    }

  };
  const loadRecommendations = async (id) => {

    try {

      const response = await axios.get(
        `${API_BASE_URL}/employees/${id}/recommend-skills`
      );

      setRecommendation(response.data);

      response.data.missingSkills.forEach(skill => {

        loadProgress(id, skill);

      });

    } catch (error) {

      console.log(error);

    }

  };
  const loadProgress = async (employeeId, skill) => {

    try {

      const response = await axios.get(
        `${API_BASE_URL}/training-progress/${employeeId}/${skill}`
      );

      if (response.data) {

        setProgressData(prev => ({
          ...prev,
          [skill]: response.data
        }));

      }

    } catch (error) {

      setProgressData(prev => ({
        ...prev,
        [skill]: {
          progress: 0,
          status: "Not Started"
        }
      }));

    }

  };
  const openTraining = async (skill) => {

    const user = JSON.parse(localStorage.getItem("user"));

    const links = {

      Java: "https://dev.java/learn/",
      "Spring Boot": "https://spring.io/guides",
      React: "https://react.dev/learn",
      HTML: "https://www.w3schools.com/html/",
      CSS: "https://www.w3schools.com/css/",
      JavaScript: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      Git: "https://git-scm.com/docs",
      "REST API": "https://restfulapi.net/",
      AWS: "https://skillbuilder.aws/",
      Selenium: "https://www.selenium.dev/documentation/"

    };

    const current = progressData[skill];

    if (!current || current.progress === 0) {

      await axios.post(
        `${API_BASE_URL}/training-progress/update`,
        {
          employeeId: user.employeeId,
          skillName: skill,
          progress: 25
        }
      );

      await loadProgress(user.employeeId, skill);

    }

    const url =
      links[skill] ||
      "https://www.google.com/search?q=" + skill + "+tutorial";

    window.open(url, "_blank");

  };

  const saveProgress = async (skill) => {

    const user = JSON.parse(localStorage.getItem("user"));

    const current = progressData[skill];

    let nextProgress = 25;

    if (current) {

      nextProgress = current.progress + 25;

      if (nextProgress > 100) {

        nextProgress = 100;

      }

    }

    await axios.post(
      `${API_BASE_URL}/training-progress/update`,
      {
        employeeId: user.employeeId,
        skillName: skill,
        progress: nextProgress
      }
    );

    await loadProgress(user.employeeId, skill);

  };

  const markCompleted = async (skill) => {

    const user = JSON.parse(localStorage.getItem("user"));

    await axios.post(
      `${API_BASE_URL}/training-progress/update`,
      {
        employeeId: user.employeeId,
        skillName: skill,
        progress: 100
      }
    );

    await loadProgress(user.employeeId, skill);

    loadRecommendations(user.employeeId);

  };

  if (!employee || !recommendation) {

    return (
      <h3 className="text-center mt-5">
        Loading...
      </h3>
    );

  }
    return (

    <div className="container mt-4">

      <h2 className="text-center mb-4">
        Employee Dashboard
      </h2>

      <div className="card shadow mb-4">

        <div className="card-header bg-success text-white">
          <h4>My Profile</h4>
        </div>

        <div className="card-body">

          <p><b>Name :</b> {employee.name}</p>
          <p><b>Email :</b> {employee.email}</p>
          <p><b>Department :</b> {employee.department}</p>
          <p><b>Role :</b> {employee.role}</p>

        </div>

      </div>

      <div className="card shadow">

        <div className="card-header bg-danger text-white">
          <h4>Missing Skills</h4>
        </div>

        <div className="card-body">

          {

            recommendation.missingSkills.length > 0 ?

            recommendation.missingSkills.map((skill) => {

              const data = progressData[skill] || {
                progress: 0,
                status: "Not Started"
              };

              return (

                <div
                  key={skill}
                  className="card mb-4 border-warning"
                >

                  <div className="card-body">

                    <h4>{skill}</h4>

                    <p>
                      <b>Status :</b> {data.status}
                    </p>

                    <div className="progress mb-3">

                      <div
                        className="progress-bar bg-success"
                        role="progressbar"
                        style={{
                          width: `${data.progress}%`
                        }}
                      >

                        {data.progress}%

                      </div>

                    </div>

                    <button
                      className="btn btn-primary me-2"
                      onClick={() => openTraining(skill)}
                    >
                      📚 Open Course
                    </button>

                    <button
                      className="btn btn-warning me-2"
                      onClick={() => saveProgress(skill)}
                      disabled={data.progress >= 100}
                    >
                      💾 Save Progress
                    </button>

                    <button
                      className="btn btn-success"
                      onClick={() => markCompleted(skill)}
                      disabled={data.progress >= 100}
                    >
                      ✅ Mark Completed
                    </button>

                  </div>

                </div>

              );

            })

            :

            <div className="alert alert-success">

              <h4>No Missing Skills 🎉</h4>

            </div>

          }

        </div>

      </div>

    </div>

  );

}

export default EmployeeProfile;