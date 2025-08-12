import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ProjectItem.css";

const ProjectItem = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [dueDate, setDueDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [description, setDescription] = useState("");
  const [projectList, setProjectList] = useState([]);
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (name.trim() === "" || description.trim() === "" || !price || !dueDate) {
      alert("All fields are required.");
      return;
    }

    const projectData = { name, price: parseFloat(price), due_date: dueDate, description };

    try {
      if (editId !== null) {
        await axios.put(`http://localhost:5000/projects/${editId}`, projectData);
      } else {
        await axios.post("http://localhost:5000/projects", projectData);
      }
      fetchProjects();
      resetForm();
      setShowModal(false);
    } catch (error) {
      console.error("Error saving project:", error);
      alert("Failed to save project. Please try again.");
    }
  };

  const handleEdit = async (item) => {
    try {
      const response = await axios.get(`http://localhost:5000/projects/${item._id}`);
      const data = response.data;
      setName(data.name);
      setPrice(data.price);
      setDueDate(new Date(data.due_date).toISOString().split("T")[0]);
      setDescription(data.description);
      setEditId(data._id);
      setShowModal(true);
    } catch (error) {
      console.error("Error fetching project details:", error);
      alert("Failed to fetch project details.");
    }
  };

  const handleAddProjectClick = () => {
    resetForm();
    setShowModal(true);
  };

  const resetForm = () => {
    setName("");
    setPrice("");
    setDueDate(new Date().toISOString().split("T")[0]);
    setDescription("");
    setEditId(null);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/projects/${id}`);
      fetchProjects();
    } catch (error) {
      console.error("Error deleting project:", error);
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
        <button className="btn btn-primary" onClick={handleAddProjectClick}>
          Add Project
        </button>
      </div>

      {projectList.length > 0 && (
        <div>
          <h4 className="text-center">Project List</h4>
          <table className="table table-bordered table-hover mt-3 w-75 m-auto bg-white shadow-sm">
            <thead className="table-dark text-center">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Price</th>
                <th>Due Date</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {projectList.map((item, index) => (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>{formatDisplayDate(item.due_date)}</td>
                  <td>{item.description}</td>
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
                  {editId ? "Edit Project" : "Add Project"}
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
                    placeholder="Enter project name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <input
                    type="number"
                    className="form-control mb-3"
                    placeholder="Enter project price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    step="0.01"
                  />
                  <input
                    type="date"
                    className="form-control mb-3"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                  />
                  <textarea
                    className="form-control mb-3"
                    placeholder="Enter project description"
                    rows="3"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  ></textarea>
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

export default ProjectItem;
