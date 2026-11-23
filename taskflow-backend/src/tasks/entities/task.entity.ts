export class Task {
  id: number;
  title: string;
  subject: string;
  deadline: string;
  priority: 'Rendah' | 'Sedang' | 'Tinggi';
  completed: boolean;
}

