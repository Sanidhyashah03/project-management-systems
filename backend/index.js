// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const Task = require("./models/taskModel");
// const Project = require("./models/projectModel");

// const app = express();
// app.use(cors({ origin: "http://localhost:5173" }));
// const PORT = 5000;

// app.use(express.json());

// // MongoDB connection
// mongoose.connect("mongodb+srv://admin:admin123@quiz.4rjvols.mongodb.net/?retryWrites=true&w=majority&appName=Quiz")
//   .then(() => console.log("Connected to MongoDB"))
//   .catch((err) => console.log("Error connecting to MongoDB:", err));

// // Project Routes
// app.get("/projects", async (req, res) => {
//   try {
//     const projects = await Project.find();
//     res.json(projects);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching projects", error: err });
//   }
// });

// app.post("/projects", async (req, res) => {
//   const { name, price, due_date, description } = req.body;
//   try {
//     const newProject = new Project({ name, price, due_date, description });
//     await newProject.save();
//     res.status(201).json(newProject);
//   } catch (err) {
//     res.status(500).json({ message: "Error adding project", error: err });
//   }
// });

// app.put("/projects/:id", async (req, res) => {
//   const { id } = req.params;
//   const { name, price, due_date, description } = req.body;
//   try {
//     const updatedProject = await Project.findByIdAndUpdate(
//       id,
//       { name, price, due_date, description },
//       { new: true }
//     );
//     if (!updatedProject) {
//       return res.status(404).json({ error: "Project not found" });
//     }
//     res.json(updatedProject);
//   } catch (err) {
//     res.status(500).json({ message: "Error updating project", error: err });
//   }
// });

// app.delete("/projects/:id", async (req, res) => {
//   const { id } = req.params;
//   try {
//     const deletedProject = await Project.findByIdAndDelete(id);
//     if (!deletedProject) {
//       return res.status(404).json({ error: "Project not found" });
//     }
//     // Optionally, delete associated tasks
//     await Task.deleteMany({ project: id });
//     res.status(204).send();
//   } catch (err) {
//     res.status(500).json({ message: "Error deleting project", error: err });
//   }
// });

// app.get("/projects/:id", async (req, res) => {
//   try {
//     const project = await Project.findById(req.params.id);
//     if (!project) {
//       return res.status(404).send({ message: "Project not found" });
//     }
//     res.send(project);
//   } catch (error) {
//     res.status(500).send({ message: "Server error" });
//   }
// });

// // Task Routes (updated to include project reference)
// app.get("/tasks", async (req, res) => {
//   try {
//     const tasks = await Task.find().populate("project", "name");
//     res.json(tasks);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching tasks", error: err });
//   }
// });

// app.post("/tasks", async (req, res) => {
//   const { task, description, status, date, project } = req.body;
//   try {
//     const newTask = new Task({ task, description, status, date, project });
//     await newTask.save();
//     res.status(201).json(newTask);
//   } catch (err) {
//     res.status(500).json({ message: "Error adding task", error: err });
//   }
// });

// app.put("/tasks/:id", async (req, res) => {
//   const { id } = req.params;
//   const { task, description, status, date, project } = req.body;
//   try {
//     const updatedTask = await Task.findByIdAndUpdate(
//       id,
//       { task, description, status, date, project },
//       { new: true }
//     );
//     if (!updatedTask) {
//       return res.status(404).json({ error: "Task not found" });
//     }
//     res.json(updatedTask);
//   } catch (err) {
//     res.status(500).json({ message: "Error updating task", error: err });
//   }
// });

// app.delete("/tasks/:id", async (req, res) => {
//   const { id } = req.params;
//   try {
//     const deletedTask = await Task.findByIdAndDelete(id);
//     if (!deletedTask) {
//       return res.status(404).json({ error: "Task not found" });
//     }
//     res.status(204).send();
//   } catch (err) {
//     res.status(500).json({ message: "Error deleting task", error: err });
//   }
// });

// app.get("/tasks/:id", async (req, res) => {
//   try {
//     const task = await Task.findById(req.params.id).populate("project", "name");
//     if (!task) {
//       return res.status(404).send({ message: "Task not found" });
//     }
//     res.send(task);
//   } catch (error) {
//     res.status(500).send({ message: "Server error" });
//   }
// });

// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Task = require("./models/taskModel");
const Project = require("./models/projectModel");

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
const PORT = 5000;

app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb+srv://admin:admin123@quiz.4rjvols.mongodb.net/?retryWrites=true&w=majority&appName=Quiz")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log("Error connecting to MongoDB:", err));

// Project Routes
app.get("/projects", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: "Error fetching projects", error: err });
  }
});

app.post("/projects", async (req, res) => {
  const { name, price, due_date, description } = req.body;
  try {
    const newProject = new Project({ name, price, due_date, description });
    await newProject.save();
    res.status(201).json(newProject);
  } catch (err) {
    res.status(500).json({ message: "Error adding project", error: err });
  }
});

app.put("/projects/:id", async (req, res) => {
  const { id } = req.params;
  const { name, price, due_date, description } = req.body;
  try {
    const updatedProject = await Project.findByIdAndUpdate(
      id,
      { name, price, due_date, description },
      { new: true }
    );
    if (!updatedProject) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json(updatedProject);
  } catch (err) {
    res.status(500).json({ message: "Error updating project", error: err });
  }
});

app.delete("/projects/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const deletedProject = await Project.findByIdAndDelete(id);
    if (!deletedProject) {
      return res.status(404).json({ error: "Project not found" });
    }
    // Delete associated tasks using project_id
    await Task.deleteMany({ project_id: id });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: "Error deleting project", error: err });
  }
});

app.get("/projects/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).send({ message: "Project not found" });
    }
    res.send(project);
  } catch (error) {
    res.status(500).send({ message: "Server error" });
  }
});

// Task Routes (updated to use project_id reference)
app.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find().populate("project_id", "name");
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Error fetching tasks", error: err });
  }
});

app.post("/tasks", async (req, res) => {
  const { task, description, status, date, project_id } = req.body;
  try {
    const newTask = new Task({ task, description, status, date, project_id });
    await newTask.save();
    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).json({ message: "Error adding task", error: err });
  }
});

app.put("/tasks/:id", async (req, res) => {
  const { id } = req.params;
  const { task, description, status, date, project_id } = req.body;
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { task, description, status, date, project_id },
      { new: true }
    );
    if (!updatedTask) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ message: "Error updating task", error: err });
  }
});

app.delete("/tasks/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: "Error deleting task", error: err });
  }
});

app.get("/tasks/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate("project_id", "name");
    if (!task) {
      return res.status(404).send({ message: "Task not found" });
    }
    res.send(task);
  } catch (error) {
    res.status(500).send({ message: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});