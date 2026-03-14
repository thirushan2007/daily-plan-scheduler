import TaskCard, { Task } from "../TaskCard/TaskCard";

interface Props {
  tasks: Task[];
  onComplete: (id: number) => void;
  onSkip: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function TaskList({
  tasks,
  onComplete,
  onSkip,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onComplete={onComplete}
          onSkip={onSkip}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
