import "./TaskCard.css";

export interface Task {
  id?: number;
  title: string;
  startTime: string;
  endTime: string;
  description: string;
  status: "PENDING" | "COMPLETED" | "SKIPPED";
  taskDate?: string;
  userId?: number;
}

interface TaskCardProps {
  task: Task;
  onComplete: (id: number) => void;
  onSkip: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function TaskCard({
  task,
  onComplete,
  onSkip,
  onEdit,
  onDelete,
}: TaskCardProps) {
  return (
    <div className={`task-card ${task.status}`}>
      <div className="task-avatar">
        <div className="avatar-circle"></div>
      </div>

      <div className="task-content">
        <h2 className="task-title">{task.title}</h2>

        <p className="task-time">
          {task.startTime} - {task.endTime} ⏰
        </p>

        <p className="task-description">{task.description}</p>

        <div className="task-buttons">
          <button
            className="btn complete"
            onClick={() => onComplete(task.id!)}
            disabled={task.status === "COMPLETED"}
          >
            COMPLETED
          </button>

          <button
            className="btn skip"
            onClick={() => onSkip(task.id!)}
            disabled={task.status === "COMPLETED"}
          >
            SKIPPED
          </button>

          <button
            className="btn edit"
            onClick={() => onEdit(task.id!)}
            disabled={task.status === "COMPLETED"}
          >
            EDIT
          </button>

          <button className="btn delete" onClick={() => onDelete(task.id!)}>
            DELETE
          </button>
        </div>
      </div>
    </div>
  );
}
