import { NavLink } from "react-router";
import styles from "./sidebar.module.scss";

interface NavItem {
  name: string;
  icon: string;
  path: string;
}

interface Section {
  title: string;
  items: NavItem[];
}

const sections: Section[] = [
  {
    title: "Prototypes",
    items: [
      { name: "Windowed App Simulator", icon: "🖥", path: "/" },
    ],
  },
  {
    title: "Components",
    items: [
      { name: "Dashboard", icon: "📊", path: "/control-panel/components/dashboard" },
      { name: "Task Card", icon: "📋", path: "/control-panel/components/task-card" },
      { name: "Main Menu", icon: "☰", path: "/control-panel/components/main-menu" },
      { name: "UI Prototype Panel", icon: "⚡", path: "/control-panel/components/UI Prototype-panel" },
      { name: "Bitzy AI", icon: "🤖", path: "/control-panel/components/bitzy-ai" },
      { name: "Bitzy Chat", icon: "💬", path: "/control-panel/components/bitzy-chat" },
      { name: "Settings", icon: "⚙", path: "/control-panel/components/settings" },
      { name: "Calendar", icon: "📅", path: "/control-panel/components/calendar" },
      { name: "Focus View", icon: "🎯", path: "/control-panel/components/focus-view" },
      { name: "Capture", icon: "📸", path: "/control-panel/components/capture" },
      { name: "Date Picker", icon: "📆", path: "/control-panel/components/date-picker" },
    ],
  },
  {
    title: "Design System",
    items: [
      { name: "Style Kit", icon: "🎨", path: "/control-panel/design-system/style-kit" },
      { name: "Style Guide 2.0", icon: "📐", path: "/control-panel/design-system/style-guide" },
    ],
  },
];

export function Sidebar() {
  return (
    <aside className={styles.sidebar} aria-label="Control panel navigation">
      <div className={styles.header}>
        <div className={styles.logo}>B</div>
        <span className={styles.appTitle}>UI Prototypeit</span>
        <span className={styles.settingsIcon}>⚙</span>
      </div>

      {sections.map((section) => (
        <nav key={section.title} className={styles.section}>
          <h2 className={styles.sectionTitle}>{section.title}</h2>
          {section.items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.active : ""}`
              }
            >
              <span className={styles.navIcon}>{item.icon}</span>
              {item.name}
            </NavLink>
          ))}
        </nav>
      ))}
    </aside>
  );
}
