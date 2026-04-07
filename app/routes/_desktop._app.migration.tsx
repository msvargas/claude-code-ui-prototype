import { LuUpload } from 'react-icons/lu';
import { EmptyState } from '~/components/sgi/empty-state/EmptyState';

export const handle = { title: 'Migracion Excel' };

export default function MigrationPage() {
  return (
    <EmptyState
      icon={<LuUpload />}
      title="Modulo en desarrollo"
      description="El modulo de Migracion estara disponible pronto. Importa tu inventario desde archivos CSV o Excel."
      ctaLabel="Ir a Inventario"
      ctaPath="/inventory"
    />
  );
}
