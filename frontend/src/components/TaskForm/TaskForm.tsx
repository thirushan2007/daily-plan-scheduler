import { Task } from "../TaskCard/TaskCard";
import "./TaskForm.css";

interface Props {
  newTask: Task;
  setNewTask: (task: Task) => void;
  handleAddTask: () => void;
  editingTaskId: number | null;
}

export default function TaskForm({
  newTask,
  setNewTask,
  handleAddTask,
  editingTaskId,
}: Props) {
  return (
    <div className="task-form">
      <input
        type="text"
        placeholder="Title"
        value={newTask.title}
        onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
      />

      <input
        type="text"
        placeholder="Start Time"
        value={newTask.startTime}
        onChange={(e) => setNewTask({ ...newTask, startTime: e.target.value })}
      />

      <input
        type="text"
        placeholder="End Time"
        value={newTask.endTime}
        onChange={(e) => setNewTask({ ...newTask, endTime: e.target.value })}
      />

      <textarea
        placeholder="Description"
        value={newTask.description}
        onChange={(e) =>
          setNewTask({ ...newTask, description: e.target.value })
        }
      />

      <button className="save-task-btn" onClick={handleAddTask}>
        {editingTaskId ? "Update Task" : "Save Task"}
      </button>
    </div>
  );
}
