export interface GroupedWorkAssignment {
  taskName: string;
  assignments: WorkAssignment[];
}

export interface WorkAssignment {
  assignmentId: number;
  workerName: string;
  taskName: string;
  requiredSkill: string;
  status: string; 

  totalHoursWorked: number;
  startDate?: string; 
  endDate?: string;
  assignedDate: string;
}

export interface CreateAssignment {
  workerId: number;
  taskId: number;
  siteId: number;
  assignedDate: string; 
}
export interface CreateLog {
  hoursWorked: number;
  notes?: string;
}