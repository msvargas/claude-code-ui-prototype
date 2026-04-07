import { LuDollarSign } from 'react-icons/lu';
import { EmptyState } from '~/components/sgi/empty-state/EmptyState';

export const handle = { title: 'Gastos y Caja' };

export default function ExpensesPage() {
  return (
    <EmptyState
      icon={<LuDollarSign />}
      title="Modulo en desarrollo"
      description="El modulo de Gastos y Caja estara disponible pronto. Registra gastos operativos y movimientos de caja."
      ctaLabel="Ir al Dashboard"
      ctaPath="/dashboard"
    />
  );
}
