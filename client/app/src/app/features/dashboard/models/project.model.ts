export interface Project {
  id: number;
  name: string;
  status: 'Active' | 'Completed' | 'On Hold';
  tasks: number;
}