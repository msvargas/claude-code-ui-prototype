import { LuChartPie } from 'react-icons/lu';
import { EmptyState } from '~/components/sgi/empty-state/EmptyState';

export const handle = { title: 'Reportes' };

export default function ReportsPage() {
  return (
    <EmptyState
      icon={<LuChartPie />}
      title="Modulo en desarrollo"
      description="El modulo de Reportes estara disponible pronto. Consulta reportes diarios y mensuales de rentabilidad."
      ctaLabel="Ir al Dashboard"
      ctaPath="/dashboard"
    />
  );
}
