import { Outlet } from "react-router";
import { Sidebar } from "~/components/sidebar/Sidebar";
import styles from "./ui-ux.module.scss";

export default function ControlPanelLayout() {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}
