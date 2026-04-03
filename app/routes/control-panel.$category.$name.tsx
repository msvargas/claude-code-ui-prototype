import { useParams } from "react-router";
import styles from "./control-panel.$category.$name.module.scss";

export default function ComponentView() {
  const { category, name } = useParams();

  const displayName = name
    ? name.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : "Unknown";

  const displayCategory = category
    ? category.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : "Unknown";

  return (
    <div className={styles.container}>
      <span className={styles.badge}>{displayCategory}</span>
      <h1 className={styles.title}>{displayName}</h1>
      <div className={styles.mockArea}>
        <p className={styles.mockText}>Component preview area</p>
        <p className={styles.mockHint}>
          Replace this placeholder with the actual <code>{displayName}</code> component.
        </p>
      </div>
    </div>
  );
}
