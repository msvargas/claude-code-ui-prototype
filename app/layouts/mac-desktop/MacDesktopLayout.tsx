import { Outlet } from "react-router";
import { MacMenuBar } from "~/components/mac-menu-bar/MacMenuBar";
import { MacWindow } from "~/components/mac-window/MacWindow";
import { SwatchBar } from "~/components/swatch-bar/SwatchBar";
import { DesktopBackground } from "~/components/desktop-background/DesktopBackground";
import styles from "./mac-desktop.module.css";

export default function MacDesktopLayout() {
  return (
    <>
      <DesktopBackground />
      <MacMenuBar appName="Blitzit" />
      <main className={styles.layout}>
        <MacWindow title="Blitzit" version="v0.1.0">
          <Outlet />
        </MacWindow>
      </main>
      <SwatchBar />
    </>
  );
}
