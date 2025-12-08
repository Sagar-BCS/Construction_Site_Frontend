export interface Task {
  taskId: number;
  taskName: string;
  description?: string;
  requiredSkillLevel: string;
  subcategoryId?: number;
  subcategoryName?: string;
  durationType: 'Daily' | 'Weekly';
}

export interface CreateTask {
  taskName: string;
  description?: string;
  requiredSkillLevel: number; 
  subcategoryId?: number; 
  subcategoryName?: string;
  durationType: number; 
}
export interface TaskDetail extends CreateTask {
  taskId: number;
}