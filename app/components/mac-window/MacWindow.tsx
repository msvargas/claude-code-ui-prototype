import { useRef, useState, useCallback, useEffect } from "react";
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
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number | null>(null);
  const dragging = useRef<"left" | "right" | null>(null);
  const startX = useRef(0);
  const startWidth = useRef(0);

  const onPointerDown = useCallback(
    (side: "left" | "right", e: React.PointerEvent) => {
      e.preventDefault();
      dragging.current = side;
      startX.current = e.clientX;
      startWidth.current = containerRef.current?.offsetWidth ?? 0;
      document.body.style.cursor = "ew-resize";
      document.body.style.userSelect = "none";
    },
    [],
  );

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      const delta = e.clientX - startX.current;
      const change = dragging.current === "right" ? delta : -delta;
      const newWidth = Math.max(400, Math.min(startWidth.current + change * 2, window.innerWidth - 40));
      setWidth(newWidth);
    };

    const onPointerUp = () => {
      if (!dragging.current) return;
      dragging.current = null;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={styles.windowContainer}
      style={width ? { width } : undefined}
    >
      <div
        className={`${styles.resizeHandle} ${styles.resizeLeft}`}
        onPointerDown={(e) => onPointerDown("left", e)}
      />
      <div
        className={`${styles.resizeHandle} ${styles.resizeRight}`}
        onPointerDown={(e) => onPointerDown("right", e)}
      />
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
