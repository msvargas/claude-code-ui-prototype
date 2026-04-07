import { Outlet } from "react-router";
import { MacMenuBar } from "~/components/mac-menu-bar/MacMenuBar";
import { MacWindow } from "~/components/mac-window/MacWindow";
import { SwatchBar } from "~/components/swatch-bar/SwatchBar";
import { SgiAuthProvider } from "~/context/sgi-auth-context";
import styles from "./desktop.module.scss";

const APP_NAME = "UI Prototype";

export default function MacDesktopLayout() {
  return (
    <>
      <MacMenuBar appName={APP_NAME} />
      <main className={styles.layout}>
        <MacWindow title={APP_NAME} version="v0.1.0">
          <SgiAuthProvider>
            <Outlet />
          </SgiAuthProvider>
        </MacWindow>
      </main>
      <SwatchBar />
    </>
  );
}
