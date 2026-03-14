import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TaskCard, { Task } from "../../components/TaskCard/TaskCard";
import "./home.css";

const Home = () => {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [newTask, setNewTask] = useState<Task>({
    title: "",
    startTime: "",
    endTime: "",
    description: "",
    status: "PENDING",
  });

  useEffect(() => {
    const loggedIn = sessionStorage.getItem("loggedIn");
    if (!loggedIn) { navigate("/login"); return; }
    fetch("http://localhost:8080/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error(err));
  }, [navigate]);

  const resetForm = () => {
    setNewTask({ title: "", startTime: "", endTime: "", description: "", status: "PENDING" });
    setEditingTaskId(null);
    setShowForm(false);
  };

  const openAddForm = () => {
    setNewTask({ title: "", startTime: "", endTime: "", description: "", status: "PENDING" });
    setEditingTaskId(null);
    setShowForm(true);
  };

  const handleAddTask = () => {
    if (!newTask.title.trim()) return;
    fetch("http://localhost:8080/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newTask.title,
        description: newTask.description,
        startTime: newTask.startTime,
        endTime: newTask.endTime,
        status: "PENDING",
        taskDate: new Date().toISOString().split("T")[0],
        userId: 1,
      }),
    })
      .then((res) => res.json())
      .then((data) => { setTasks((prev) => [...prev, data]); resetForm(); })
      .catch((err) => console.error(err));
  };

  const handleUpdateTask = () => {
    if (editingTaskId === null) return;
    fetch(`http://localhost:8080/api/tasks/${editingTaskId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newTask, id: editingTaskId, taskDate: new Date().toISOString().split("T")[0], userId: 1 }),
    })
      .then((res) => res.json())
      .then((data) => { setTasks((prev) => prev.map((t) => (t.id === editingTaskId ? data : t))); resetForm(); })
      .catch((err) => console.error(err));
  };

  const patchStatus = (id: number, status: string) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    fetch(`http://localhost:8080/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...task, status }),
    })
      .then((res) => res.json())
      .then((data) => setTasks((prev) => prev.map((t) => (t.id === id ? data : t))));
  };

  const handleComplete = (id: number) => patchStatus(id, "COMPLETED");
  const handleSkip = (id: number) => patchStatus(id, "SKIPPED");

  const handleEdit = (id: number) => {
    const taskToEdit = tasks.find((t) => t.id === id);
    if (!taskToEdit) return;
    setNewTask(taskToEdit);
    setEditingTaskId(id);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    fetch(`http://localhost:8080/api/tasks/${id}`, { method: "DELETE" })
      .then(() => setTasks((prev) => prev.filter((t) => t.id !== id)))
      .catch((err) => console.error(err));
  };

  const handleLogout = () => {
    sessionStorage.removeItem("loggedIn");
    navigate("/login", { replace: true });
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "COMPLETED").length;
  const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric",
  });

  return (
    <div className="home-container-main">

      {/* ══ STICKY TOP: Header + Progress ══ */}
      <div className="sticky-top">
        <div className="home-header">
          <span className="title-page">⚡ Daily Planner</span>
          <div className="header-right">
            <button className="add-task-btn" onClick={openAddForm}>+ New Task</button>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </div>

        <div className="progress-container">
          <span className="progress-label">// Progress</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: progress > 0 ? `${progress}%` : "6px" }} />
          </div>
          <span className="progress-pct">{completedTasks}/{totalTasks} &nbsp; {progress}%</span>
        </div>
      </div>

      {/* ══ MODAL FORM ══ */}
      {showForm && (
        <div className="form-overlay" onClick={(e) => { if (e.target === e.currentTarget) resetForm(); }}>
          <div className="task-form">
            <p className="task-form-header">{editingTaskId ? "// Edit Task" : "// New Task"}</p>

            <input
              type="text"
              placeholder="Task title_"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            />

            <div className="time-row">
              <span>Start</span>
              <input type="time" value={newTask.startTime}
                onChange={(e) => setNewTask({ ...newTask, startTime: e.target.value })} />
              <span>End</span>
              <input type="time" value={newTask.endTime}
                onChange={(e) => setNewTask({ ...newTask, endTime: e.target.value })} />
            </div>

            <textarea
              placeholder="Description (optional)_"
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
            />

            <div className="form-actions">
              <button className="save-task-btn" onClick={editingTaskId ? handleUpdateTask : handleAddTask}>
                {editingTaskId ? "Update Task" : "Save Task"}
              </button>
              <button className="cancel-form-btn" onClick={resetForm}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ══ SCROLLABLE BODY ══ */}
      <div className="home-body">

        {/* Date Hero — stays fixed in view */}
        <div className="date-hero">
          <p className="date-label">Today</p>
          <h1 className="date-title">{today}</h1>
        </div>

        {/* ── INDEPENDENT SCROLL SECTION for tasks ── */}
        <div className="task-scroll-section">
          <div className="task-section-header">
            <span className="task-section-title">// Tasks</span>
            <span className="task-count-badge">{totalTasks} total</span>
          </div>

          <div className="task-list">
            {tasks.length === 0 && (
              <div className="tasks-empty">No tasks yet. Hit + New Task above.</div>
            )}
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onComplete={handleComplete}
                onSkip={handleSkip}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Home;
