import { Link } from "react-router";
import { useEffect, useState } from "react";
import { FaApple } from "react-icons/fa";
import styles from "./mac-menu-bar.module.scss";

const MENU_ITEMS = ["File", "Edit", "View", "Window", "Help"];

function useClock() {
  const [time, setTime] = useState(() => formatTime());

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime()), 10_000);
    return () => clearInterval(id);
  }, []);

  return time;
}

function formatTime(): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());
}

interface MacMenuBarProps {
  appName?: string;
}

export function MacMenuBar({ appName = "Prototype" }: MacMenuBarProps) {
  const clock = useClock();

  return (
    <nav className={styles.menuBar} aria-label="macOS menu bar">
      <div className={styles.left}>
        <Link to="/control-panel" className={styles.appleIcon} aria-label="Open control panel">
          <FaApple />
        </Link>
        <span className={`${styles.menuItem} ${styles.appName}`}>{appName}</span>
        {MENU_ITEMS.map((item) => (
          <span key={item} className={styles.menuItem}>
            {item}
          </span>
        ))}
      </div>
      <div className={styles.right}>
        <div className={styles.iconGroup}>
          <span className={styles.statusIcon} />
          <span className={styles.statusIcon} />
          <span className={styles.statusIcon} />
        </div>
        <span className={styles.clock}>{clock}</span>
      </div>
    </nav>
  );
}
