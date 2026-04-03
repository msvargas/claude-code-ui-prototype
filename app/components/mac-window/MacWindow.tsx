import { useRef, useState, useCallback, useEffect } from "react";
import type { ReactNode } from "react";
import styles from "./mac-window.module.scss";

type DragEdge = "left" | "right" | "top" | "bottom" | null;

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
  const [size, setSize] = useState<{ width: number | null; height: number | null }>({
    width: null,
    height: null,
  });
  const dragging = useRef<DragEdge>(null);
  const startPos = useRef({ x: 0, y: 0 });
  const startSize = useRef({ w: 0, h: 0 });

  const onPointerDown = useCallback(
    (edge: DragEdge, e: React.PointerEvent) => {
      e.preventDefault();
      dragging.current = edge;
      startPos.current = { x: e.clientX, y: e.clientY };
      startSize.current = {
        w: containerRef.current?.offsetWidth ?? 0,
        h: containerRef.current?.offsetHeight ?? 0,
      };
      const cursor = edge === "left" || edge === "right" ? "ew-resize" : "ns-resize";
      document.body.style.cursor = cursor;
      document.body.style.userSelect = "none";
    },
    [],
  );

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      const dx = e.clientX - startPos.current.x;
      const dy = e.clientY - startPos.current.y;
      const edge = dragging.current;

      if (edge === "left" || edge === "right") {
        const change = edge === "right" ? dx : -dx;
        const newWidth = Math.max(400, Math.min(startSize.current.w + change * 2, window.innerWidth - 40));
        setSize((prev) => ({ ...prev, width: newWidth }));
      } else {
        const change = edge === "bottom" ? dy : -dy;
        const maxH = window.innerHeight - 120;
        const newHeight = Math.max(300, Math.min(startSize.current.h + change * 2, maxH));
        setSize((prev) => ({ ...prev, height: newHeight }));
      }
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

  const inlineStyle: React.CSSProperties = {};
  if (size.width) inlineStyle.width = size.width;
  if (size.height) inlineStyle.height = size.height;

  return (
    <div
      ref={containerRef}
      className={styles.windowContainer}
      style={Object.keys(inlineStyle).length ? inlineStyle : undefined}
    >
      <div
        className={`${styles.resizeHandle} ${styles.resizeLeft}`}
        onPointerDown={(e) => onPointerDown("left", e)}
      />
      <div
        className={`${styles.resizeHandle} ${styles.resizeRight}`}
        onPointerDown={(e) => onPointerDown("right", e)}
      />
      <div
        className={`${styles.resizeHandle} ${styles.resizeTop}`}
        onPointerDown={(e) => onPointerDown("top", e)}
      />
      <div
        className={`${styles.resizeHandle} ${styles.resizeBottom}`}
        onPointerDown={(e) => onPointerDown("bottom", e)}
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
