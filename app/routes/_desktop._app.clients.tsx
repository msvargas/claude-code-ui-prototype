import { LuUsers } from 'react-icons/lu';
import { EmptyState } from '~/components/sgi/empty-state/EmptyState';

export const handle = { title: 'Clientes' };

export default function ClientsPage() {
  return (
    <EmptyState
      icon={<LuUsers />}
      title="Modulo en desarrollo"
      description="El modulo de Clientes estara disponible pronto. Mientras tanto, puedes registrar clientes directamente desde Facturacion."
      ctaLabel="Ir a Facturacion"
      ctaPath="/billing"
    />
  );
}
