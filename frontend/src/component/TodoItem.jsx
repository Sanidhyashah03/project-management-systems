import React, { useEffect, useState } from "react";
import axios from "axios";
import "./TaskItem.css";

const TaskItem = () => {
  const [task, setTask] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [taskList, setTaskList] = useState([]);
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [project, setProject] = useState("");
  const [projectList, setProjectList] = useState([]);

  useEffect(() => {
    fetchTasks();
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await axios.get("http://localhost:5000/projects");
      setProjectList(response.data);
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  };

  const fetchTasks = async () => {
    try {
      const response = await axios.get("http://localhost:5000/tasks");
      const statusOrder = { Pending: 1, InProgress: 2, Completed: 3 };
      const sortedTasks = response.data.sort((a, b) => {
        const dateA = new Date(a.date);
        const dateB = new Date(b.date);
        if (dateA < dateB) return -1;
        if (dateA > dateB) return 1;
        return statusOrder[a.status] - statusOrder[b.status];
      });
      setTaskList(sortedTasks);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (task.trim() === "" || description.trim() === "" || !project) {
      alert("Task, Description, and Project fields are required.");
      return;
    }

    const taskData = { task, description, status, date, project };

    try {
      if (editId !== null) {
        await axios.put(`http://localhost:5000/tasks/${editId}`, taskData);
      } else {
        await axios.post("http://localhost:5000/tasks", taskData);
      }
      fetchTasks();
      resetForm();
      setShowModal(false);
    } catch (error) {
      console.error("Error saving task:", error);
      alert("Failed to save task. Please try again.");
    }
  };

  const handleEdit = async (item) => {
    try {
      const response = await axios.get(`http://localhost:5000/tasks/${item._id}`);
      const data = response.data;
      setTask(data.task);
      setDescription(data.description);
      setStatus(data.status);
      setProject(data.project._id);
      setEditId(data._id);
      const formattedDate = new Date(data.date).toISOString().split("T")[0];
      setDate(formattedDate);
      setShowModal(true);
    } catch (error) {
      console.error("Error fetching task details:", error);
      alert("Failed to fetch task details.");
    }
  };

  const handleAddTaskClick = () => {
    resetForm();
    setShowModal(true);
  };

  const resetForm = () => {
    setTask("");
    setDescription("");
    setStatus("Pending");
    setProject("");
    setEditId(null);
    setDate(new Date().toISOString().split("T")[0]);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":
        return "text-danger";
      case "InProgress":
        return "text-warning";
      case "Completed":
        return "text-success";
      default:
        return "";
    }
  };

  const getRowStyle = (status) => {
    switch (status) {
      case "Pending":
        return { backgroundColor: "#f8d7da", color: "black" };
      case "InProgress":
        return { backgroundColor: "#fff3cd", color: "black" };
      case "Completed":
        return { backgroundColor: "#d4edda", color: "black" };
      default:
        return { color: "black" };
    }
  };

  const formatDisplayDate = (isoDate) => {
    if (!isoDate) return "";
    const dateObj = new Date(isoDate);
    if (isNaN(dateObj)) return "";
    const day = String(dateObj.getDate()).padStart(2, "0");
    const month = String(dateObj.getMonth() + 1).padStart(2, "0");
    const year = dateObj.getFullYear();
    return `${day}-${month}-${year}`;
  };

  return (
    <div className="container mt-4">
      <div className="text-center mb-3">
        <button className="btn btn-primary" onClick={handleAddTaskClick}>
          Add Task
        </button>
      </div>

      {taskList.length > 0 && (
        <div>
          <h4 className="text-center">Task List</h4>
          <table className="table table-bordered table-hover mt-3 w-75 m-auto bg-white shadow-sm">
            <thead className="table-dark text-center">
              <tr>
                <th>#</th>
                <th>Start Date</th>
                <th>Task</th>
                <th>Description</th>
                <th>Project</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {taskList.map((item, index) => (
                <tr key={item._id} style={getRowStyle(item.status)}>
                  <td>{index + 1}</td>
                  <td>{formatDisplayDate(item.date)}</td>
                  <td>{item.task}</td>
                  <td>{item.description}</td>
                  <td>{item.project?.name || "No Project"}</td>
                  <td className={getStatusClass(item.status)}>{item.status}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning m-2"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(item._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="modal d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content shadow">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editId ? "Edit Task" : "Add Task"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Enter task title"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                  />
                  <textarea
                    className="form-control mb-3"
                    placeholder="Enter task description"
                    rows="3"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  ></textarea>
                  <input
                    type="date"
                    className="form-control mb-3"
                    placeholder="Enter task date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                  <select
                    className="form-select mb-3"
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                  >
                    <option value="">Select Project</option>
                    {projectList.map((proj) => (
                      <option key={proj._id} value={proj._id}>
                        {proj.name}
                      </option>
                    ))}
                  </select>
                  <select
                    className="form-select"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="Pending">Pending</option>
                    <option value="InProgress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editId ? "Update" : "Add"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskItem;