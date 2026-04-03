import type { ReactNode } from "react";
import styles from "./mac-window.module.scss";

interface MacWindowProps {
  title?: string;
  version?: string;
  children: ReactNode;
}

export function MacWindow({
  title = "Prototype",
  version = "v0.1.0",
  children,
}: MacWindowProps) {
  return (
    <div className={styles.windowContainer}>
      <div className={styles.titleBar}>
        <div className={styles.trafficLights}>
          <span className={`${styles.trafficLight} ${styles.close}`} />
          <span className={`${styles.trafficLight} ${styles.minimize}`} />
          <span className={`${styles.trafficLight} ${styles.maximize}`} />
        </div>
        <span className={styles.titleText}>{title}</span>
        <span className={styles.titleVersion}>{version}</span>
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
