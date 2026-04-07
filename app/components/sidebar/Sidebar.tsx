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
  LuLayoutGrid,
  LuPackage,
  LuFileText,
  LuTable,
} from "react-icons/lu";
import styles from "./sidebar.module.scss";

interface NavItem {
  name: string;
  icon: ReactNode;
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
      { name: "Windowed App Simulator", icon: <LuMonitor />, path: "/" },
    ],
  },
  {
    title: "Components",
    items: [
      { name: "Dashboard", icon: <LuLayoutDashboard />, path: "/ui-ux/components/dashboard" },
      { name: "Task Card", icon: <LuClipboardList />, path: "/ui-ux/components/task-card" },
      { name: "Main Menu", icon: <LuMenu />, path: "/ui-ux/components/main-menu" },
      { name: "UI Prototype Panel", icon: <LuZap />, path: "/ui-ux/components/ui-prototype-panel" },
      { name: "AI", icon: <LuBot />, path: "/ui-ux/components/ai" },
      { name: "Chat", icon: <LuMessageCircle />, path: "/ui-ux/components/chat" },
      { name: "Settings", icon: <LuSettings />, path: "/ui-ux/components/settings" },
      { name: "Calendar", icon: <LuCalendar />, path: "/ui-ux/components/calendar" },
      { name: "Focus View", icon: <LuFocus />, path: "/ui-ux/components/focus-view" },
      { name: "Capture", icon: <LuCamera />, path: "/ui-ux/components/capture" },
      { name: "Date Picker", icon: <LuCalendarDays />, path: "/ui-ux/components/date-picker" },
    ],
  },
  {
    title: "LaCaja AI",
    items: [
      { name: "SGI Dashboard", icon: <LuLayoutGrid />, path: "/ui-ux/components/sgi-dashboard" },
      { name: "SGI Inventory", icon: <LuPackage />, path: "/ui-ux/components/sgi-inventory" },
      { name: "SGI Billing", icon: <LuFileText />, path: "/ui-ux/components/sgi-billing" },
      { name: "SGI Data Table", icon: <LuTable />, path: "/ui-ux/components/sgi-data-table" },
    ],
  },
  {
    title: "Design System",
    items: [
      { name: "Style Kit", icon: <LuPalette />, path: "/ui-ux/design-system/style-kit" },
      { name: "Style Guide 2.0", icon: <LuRuler />, path: "/ui-ux/design-system/style-guide" },
    ],
  },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className={styles.backdrop}
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}
        aria-label="Control panel navigation"
      >
        <div className={styles.header}>
          <div className={styles.logo}>UI</div>
          <span className={styles.appTitle}>UI Prototype</span>
          <span className={styles.settingsIcon}><LuSettings /></span>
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
                onClick={() => onClose?.()}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                {item.name}
              </NavLink>
            ))}
          </nav>
        ))}
      </aside>
    </>
  );
}
