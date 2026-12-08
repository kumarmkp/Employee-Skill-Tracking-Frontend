import React, { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config";

function TrainingProgress() {

  const [progressList, setProgressList] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {

    try {

      const response = await axios.get(
        `${API_BASE_URL}/training-progress`
      );

      setProgressList(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const completed = progressList.filter(
    item => item.status === "Completed"
  ).length;

  const inProgress = progressList.filter(
    item => item.status === "In Progress"
  ).length;

  const notStarted = progressList.filter(
    item => item.status === "Not Started"
  ).length;

  return (

    <div className="container-fluid mt-4">

      {/* Summary Cards */}

      <div className="row mb-4">

        <div className="col-md-3">

          <div className="card bg-primary text-white shadow">

            <div className="card-body text-center">

              <h5>Total Trainings</h5>

              <h2>{progressList.length}</h2>

            </div>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card bg-success text-white shadow">

            <div className="card-body text-center">

              <h5>Completed</h5>

              <h2>{completed}</h2>

            </div>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card bg-warning text-dark shadow">

            <div className="card-body text-center">

              <h5>In Progress</h5>

              <h2>{inProgress}</h2>

            </div>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card bg-danger text-white shadow">

            <div className="card-body text-center">

              <h5>Not Started</h5>

              <h2>{notStarted}</h2>

            </div>

          </div>

        </div>

      </div>

      {/* Training Table */}

      <div className="card shadow-lg border-0">

        <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">

          <h3 className="mb-0">

            📈 Employee Training Progress

          </h3>

          <button
            className="btn btn-light"
            onClick={loadProgress}
          >
            Refresh
          </button>

        </div>

        <div className="card-body">

          <div className="row mb-3">

            <div className="col-md-4">

              <input
                type="text"
                className="form-control"
                placeholder="Search Employee..."
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
              />

            </div>

          </div>

          <table className="table table-hover table-bordered align-middle">

            <thead className="table-dark">

              <tr>

                <th>S.No</th>

                <th>Employee Name</th>

                <th>Skill</th>

                <th>Progress</th>

                <th>Status</th>

              </tr>

            </thead>

            <tbody>

              {progressList
                .filter(item =>
                  item.employeeName
                    ?.toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((item,index)=>(

                  <tr key={item.id}>

                    <td>{index+1}</td>

                    <td>{item.employeeName}</td>

                    <td>{item.skillName}</td>

                    <td style={{width:"260px"}}>

                      <div className="progress">

                        <div
                          className={
                            item.progress===100
                            ?"progress-bar bg-success"
                            :item.progress>=50
                            ?"progress-bar bg-warning"
                            :"progress-bar bg-info"
                          }
                          style={{
                            width:item.progress+"%"
                          }}
                        >

                          {item.progress}%

                        </div>

                      </div>

                    </td>

                    <td>

                      {item.status==="Completed" &&

                        <span className="badge bg-success">

                          Completed

                        </span>

                      }

                      {item.status==="In Progress" &&

                        <span className="badge bg-warning text-dark">

                          In Progress

                        </span>

                      }

                      {item.status==="Not Started" &&

                        <span className="badge bg-secondary">

                          Not Started

                        </span>

                      }

                    </td>

                  </tr>

                ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default TrainingProgress;