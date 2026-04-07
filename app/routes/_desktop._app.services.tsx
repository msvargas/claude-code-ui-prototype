import { LuStethoscope } from 'react-icons/lu';
import { EmptyState } from '~/components/sgi/empty-state/EmptyState';

export const handle = { title: 'Servicios Clinicos' };

export default function ServicesPage() {
  return (
    <EmptyState
      icon={<LuStethoscope />}
      title="Modulo en desarrollo"
      description="El modulo de Servicios Clinicos estara disponible pronto. Podras facturar servicios medicos sin afectar el inventario."
      ctaLabel="Ir a Facturacion"
      ctaPath="/billing"
    />
  );
}
