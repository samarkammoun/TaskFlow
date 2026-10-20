export interface Task {
  id: number;
  title: string;
  priority: 'Haute' | 'Moyenne' | 'Basse';
  status: 'En attente' | 'En cours' | 'Terminé';
  assignedId?: number;
  dueDate?: string;
  description?: string;
}
