import { NavLink } from "react-router";
import type { ReactNode } from "react";
import {
  LuMonitor,
  LuLayoutDashboard,
  LuClipboardList,
  LuMenu,
  LuZap,
  LuBot,
  LuMessageCircle,
  LuSettings,
  LuCalendar,
  LuFocus,
  LuCamera,
  LuCalendarDays,
  LuPalette,
  LuRuler,
} from "react-icons/lu";
import styles from "./ui-ux._index.module.scss";

type Status = "built" | "placeholder" | "planned";

interface ComponentEntry {
  name: string;
  icon: ReactNode;
  path: string;
  status: Status;
  description: string;
}

interface Section {
  title: string;
  items: ComponentEntry[];
}

const sections: Section[] = [
  {
    title: "Prototypes",
    items: [
      {
        name: "Windowed App Simulator",
        icon: <LuMonitor />,
        path: "/",
        status: "built",
        description: "macOS-style desktop with resizable window and menu bar",
      },
    ],
  },
  {
    title: "Components",
    items: [
      {
        name: "Dashboard",
        icon: <LuLayoutDashboard />,
        path: "/ui-ux/components/dashboard",
        status: "placeholder",
        description: "Overview panel with key metrics and activity feed",
      },
      {
        name: "Task Card",
        icon: <LuClipboardList />,
        path: "/ui-ux/components/task-card",
        status: "built",
        description: "Kanban-style card with status, assignee, and priority",
      },
      {
        name: "Main Menu",
        icon: <LuMenu />,
        path: "/ui-ux/components/main-menu",
        status: "placeholder",
        description: "Primary navigation menu with nested items",
      },
      {
        name: "UI Prototype Panel",
        icon: <LuZap />,
        path: "/ui-ux/components/ui-prototype-panel",
        status: "placeholder",
        description: "Container for previewing component prototypes",
      },
      {
        name: "AI",
        icon: <LuBot />,
        path: "/ui-ux/components/ai",
        status: "placeholder",
        description: "AI assistant interface with prompt and response areas",
      },
      {
        name: "Chat",
        icon: <LuMessageCircle />,
        path: "/ui-ux/components/chat",
        status: "placeholder",
        description: "Real-time messaging panel with message bubbles",
      },
      {
        name: "Settings",
        icon: <LuSettings />,
        path: "/ui-ux/components/settings",
        status: "placeholder",
        description: "Preferences and configuration with grouped controls",
      },
      {
        name: "Calendar",
        icon: <LuCalendar />,
        path: "/ui-ux/components/calendar",
        status: "placeholder",
        description: "Month and week views with event overlays",
      },
      {
        name: "Focus View",
        icon: <LuFocus />,
        path: "/ui-ux/components/focus-view",
        status: "placeholder",
        description: "Distraction-free single-task workspace",
      },
      {
        name: "Capture",
        icon: <LuCamera />,
        path: "/ui-ux/components/capture",
        status: "placeholder",
        description: "Screenshot and recording capture tool",
      },
      {
        name: "Date Picker",
        icon: <LuCalendarDays />,
        path: "/ui-ux/components/date-picker",
        status: "placeholder",
        description: "Calendar dropdown for single and range date selection",
      },
    ],
  },
  {
    title: "Design System",
    items: [
      {
        name: "Style Kit",
        icon: <LuPalette />,
        path: "/ui-ux/design-system/style-kit",
        status: "built",
        description: "Token playground with color, spacing, and typography swatches",
      },
      {
        name: "Style Guide 2.0",
        icon: <LuRuler />,
        path: "/ui-ux/design-system/style-guide",
        status: "built",
        description: "Comprehensive design language reference and documentation",
      },
    ],
  },
];

const statusLabel: Record<Status, string> = {
  built: "Built",
  placeholder: "Placeholder",
  planned: "Planned",
};

export default function ControlPanelIndex() {
  const totalCount = sections.reduce((sum, s) => sum + s.items.length, 0);
  const builtCount = sections.reduce(
    (sum, s) => sum + s.items.filter((i) => i.status === "built").length,
    0,
  );

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Control Panel</h1>
        <p className={styles.subtitle}>
          Component inventory with build status
          <span className={styles.counter}>
            {builtCount} / {totalCount} built
          </span>
        </p>
      </header>

      {sections.map((section) => (
        <section key={section.title} className={styles.section}>
          <h2 className={styles.sectionTitle}>{section.title}</h2>
          <div className={styles.grid}>
            {section.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={styles.card}
              >
                <div className={styles.cardHeader}>
                  <span className={styles.cardIcon}>{item.icon}</span>
                  <span
                    className={`${styles.badge} ${styles[item.status]}`}
                  >
                    {statusLabel[item.status]}
                  </span>
                </div>
                <h3 className={styles.cardName}>{item.name}</h3>
                <p className={styles.cardDescription}>{item.description}</p>
              </NavLink>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
