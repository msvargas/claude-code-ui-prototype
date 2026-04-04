import { useState } from "react";
import { Outlet } from "react-router";
import { Sidebar } from "~/components/sidebar/Sidebar";
import { LuMenu } from "react-icons/lu";
import styles from "./layout.module.scss";

export default function ControlPanelLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={styles.layout}>
      <button
        className={styles.menuToggle}
        onClick={() => setSidebarOpen(true)}
        aria-label="Open navigation"
      >
        <LuMenu />
      </button>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}
