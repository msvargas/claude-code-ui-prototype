import { Outlet, useMatches } from 'react-router';
import { SgiAuthProvider } from '~/context/sgi-auth-context';
import { SgiSidebar } from '~/components/sgi/sidebar/SgiSidebar';
import { SgiTopbar } from '~/components/sgi/topbar/SgiTopbar';
import styles from './sgi-app-shell.module.scss';

interface RouteHandle {
  title?: string;
  subtitle?: string;
}

export function SgiAppShell() {
  const matches = useMatches();
  const lastMatch = matches[matches.length - 1];
  const handle = (lastMatch?.handle as RouteHandle) ?? {};
  const title = handle.title ?? 'Dashboard';
  const subtitle = handle.subtitle;

  return (
    <div data-sgi className={styles.shell}>
      <SgiAuthProvider>
        <SgiSidebar />
        <div className={styles.main}>
          <SgiTopbar title={title} subtitle={subtitle} />
          <div className={styles.content}>
            <Outlet />
          </div>
        </div>
      </SgiAuthProvider>
    </div>
  );
}
