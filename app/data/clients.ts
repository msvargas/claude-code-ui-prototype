export interface Client {
  readonly id: string;
  readonly nombre: string;
  readonly apellido: string;
  readonly cedula: string;
  readonly tipo: 'persona' | 'empresa';
  readonly telefono: string;
  readonly direccion: string;
}

export function getClientFullName(client: Client): string {
  return `${client.nombre} ${client.apellido}`.trim();
}

export function searchClients(clients: readonly Client[], query: string): readonly Client[] {
  const q = query.toLowerCase().trim();
  if (!q) return clients;
  return clients.filter(
    (c) =>
      c.nombre.toLowerCase().includes(q) ||
      c.apellido.toLowerCase().includes(q) ||
      c.cedula.includes(q) ||
      getClientFullName(c).toLowerCase().includes(q),
  );
}

export const CLIENTS: readonly Client[] = [
  {
    id: 'cli-000',
    nombre: 'Cliente',
    apellido: 'General',
    cedula: '0000000000',
    tipo: 'persona',
    telefono: '',
    direccion: '',
  },
  {
    id: 'cli-001',
    nombre: 'María',
    apellido: 'Rodríguez Pérez',
    cedula: '37892145',
    tipo: 'persona',
    telefono: '3142567890',
    direccion: 'Cra. 27 #45-12, Bucaramanga',
  },
  {
    id: 'cli-002',
    nombre: 'Jorge',
    apellido: 'Gómez Torres',
    cedula: '91352874',
    tipo: 'persona',
    telefono: '3209876543',
    direccion: 'Cll. 10 #18-34, Floridablanca',
  },
  {
    id: 'cli-003',
    nombre: 'Ana',
    apellido: 'Martínez López',
    cedula: '46312690',
    tipo: 'persona',
    telefono: '3016543210',
    direccion: 'Cra. 33 #52-08, Bucaramanga',
  },
  {
    id: 'cli-004',
    nombre: 'Droguería',
    apellido: 'El Alivio S.A.S.',
    cedula: '900234567-1',
    tipo: 'empresa',
    telefono: '6076521890',
    direccion: 'Cll. 5 #22-60, Floridablanca',
  },
  {
    id: 'cli-005',
    nombre: 'Carlos',
    apellido: 'Herrera Díaz',
    cedula: '13478920',
    tipo: 'persona',
    telefono: '3187654321',
    direccion: 'Av. Quebrada Seca #14-25, Bucaramanga',
  },
] as const;
