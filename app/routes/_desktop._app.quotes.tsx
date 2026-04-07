import { LuClipboardCheck } from 'react-icons/lu';
import { EmptyState } from '~/components/sgi/empty-state/EmptyState';

export const handle = { title: 'Cotizaciones' };

export default function QuotesPage() {
  return (
    <EmptyState
      icon={<LuClipboardCheck />}
      title="Modulo en desarrollo"
      description="El modulo de Cotizaciones estara disponible pronto. Podras generar cotizaciones y convertirlas en facturas."
      ctaLabel="Ir a Facturacion"
      ctaPath="/billing"
    />
  );
}
