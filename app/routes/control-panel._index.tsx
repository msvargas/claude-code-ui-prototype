import styles from "./control-panel._index.module.scss";

export default function ControlPanelIndex() {
  return (
    <div className={styles.welcome}>
      <h1 className={styles.title}>Control Panel</h1>
      <p className={styles.subtitle}>Select a component from the sidebar to preview it.</p>
    </div>
  );
}
