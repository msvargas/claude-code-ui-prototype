import { LuActivity } from 'react-icons/lu';
import { EmptyState } from '~/components/sgi/empty-state/EmptyState';

export const handle = { title: 'Movimientos' };

export default function MovementsPage() {
  return (
    <EmptyState
      icon={<LuActivity />}
      title="Modulo en desarrollo"
      description="El modulo de Movimientos estara disponible pronto. Veras la trazabilidad de ventas, ajustes y migraciones."
      ctaLabel="Ir al Dashboard"
      ctaPath="/dashboard"
    />
  );
}
