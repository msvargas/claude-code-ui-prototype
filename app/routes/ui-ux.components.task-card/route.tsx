import { useState } from "react";
import { LuCheck, LuClock, LuTag, LuCalendarDays } from "react-icons/lu";
import styles from "./task-card.module.scss";

interface Task {
  id: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  dueDate: string;
  tags: string[];
  completed: boolean;
}

const SAMPLE_TASKS: Task[] = [
  {
    id: "1",
    title: "Design login flow",
    description: "Create wireframes for the authentication screens including SSO",
    priority: "high",
    dueDate: "Apr 5",
    tags: ["design", "auth"],
    completed: false,
  },
  {
    id: "2",
    title: "Update color tokens",
    description: "Migrate from hex to oklch across the design system",
    priority: "medium",
    dueDate: "Apr 8",
    tags: ["tokens", "refactor"],
    completed: false,
  },
  {
    id: "3",
    title: "Icon audit",
    description: "Replace inconsistent icons with Lucide set",
    priority: "low",
    dueDate: "Apr 12",
    tags: ["cleanup"],
    completed: true,
  },
];

const PRIORITY_LABELS: Record<Task["priority"], string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
};

export default function TaskCardExample() {
  const [tasks, setTasks] = useState(SAMPLE_TASKS);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  return (
    <div className={styles.container}>
      <span className={styles.badge}>Components</span>
      <h1 className={styles.title}>Task Card</h1>
      <p className={styles.description}>
        Interactive task cards with priority levels, tags, and completion toggle.
      </p>

      <div className={styles.cardList}>
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`${styles.card} ${task.completed ? styles.completed : ""}`}
          >
            <button
              className={styles.checkbox}
              onClick={() => toggleTask(task.id)}
              aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
            >
              {task.completed && <LuCheck />}
            </button>

            <div className={styles.cardContent}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>{task.title}</h3>
                <span className={`${styles.priority} ${styles[task.priority]}`}>
                  {PRIORITY_LABELS[task.priority]}
                </span>
              </div>
              <p className={styles.cardDescription}>{task.description}</p>
              <div className={styles.cardMeta}>
                <span className={styles.metaItem}>
                  <LuCalendarDays />
                  {task.dueDate}
                </span>
                <span className={styles.metaItem}>
                  <LuClock />
                  {task.completed ? "Done" : "In progress"}
                </span>
                <div className={styles.tags}>
                  {task.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      <LuTag />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
