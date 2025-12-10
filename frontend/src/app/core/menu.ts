export interface MenuItem {
  label: string;
  route: string;
  icon: string;
  roles: string[];
}

const STAFF_ITEMS: MenuItem[] = [
  { label: 'Inicio', route: '/dashboard', icon: '🏠', roles: ['superadmin', 'admin', 'doctor', 'staff'] },
  { label: 'Pacientes', route: '/dashboard/patients', icon: '👥', roles: ['superadmin', 'admin', 'doctor', 'staff'] },
  { label: 'Productos', route: '/dashboard/products', icon: '📦', roles: ['superadmin', 'admin', 'staff'] },
  { label: 'TPV / Ventas', route: '/dashboard/pos', icon: '💳', roles: ['superadmin', 'admin', 'staff'] },
  { label: 'Citas', route: '/dashboard/appointments', icon: '📅', roles: ['superadmin', 'admin', 'doctor', 'staff'] }
  ,{ label: 'Usuarios', route: '/dashboard/users', icon: '👥', roles: ['superadmin'] }
];

const PATIENT_ITEMS: MenuItem[] = [
  { label: 'Mi Perfil', route: '/dashboard/my-profile', icon: '👤', roles: ['patient'] },
  { label: 'Solicitar Cita', route: '/dashboard/request-appointment', icon: '📅', roles: ['patient'] },
  { label: 'Mis Documentos', route: '/dashboard/my-documents', icon: '📄', roles: ['patient'] },
  { label: 'Mi Lealtad', route: '/dashboard/my-loyalty', icon: '🎁', roles: ['patient'] }
];

export function getMenuForRole(role: string): MenuItem[] {
  // Superadmin y admin solo ven items de staff (no items de paciente)
  if (role === 'superadmin' || role === 'admin') return STAFF_ITEMS;
  
  // Pacientes solo ven sus propios items
  if (role === 'patient') return PATIENT_ITEMS;
  
  // Otros roles (doctor, staff) filtran según sus permisos
  const all = [...STAFF_ITEMS, ...PATIENT_ITEMS];
  return all.filter(item => item.roles.includes(role));
}

export const ALL_MENU_ITEMS = [...STAFF_ITEMS, ...PATIENT_ITEMS];
