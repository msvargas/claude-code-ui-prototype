import styles from "./_desktop._index.module.scss";

export function meta() {
  return [
    { title: "UI Prototype — Interactive" },
    { name: "description", content: "Interactive UI Prototype Layout" },
  ];
}

export default function Home() {
  return (
    <div className={styles.placeholder}>
      <h1 className={styles.title}>Placeholder App</h1>
      <p className={styles.subtitle}>Render Prototype</p>
    </div>
  );
}
