import type { Route } from "./+types/home";
import styles from "./home.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Blitzit — Prototype" },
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
