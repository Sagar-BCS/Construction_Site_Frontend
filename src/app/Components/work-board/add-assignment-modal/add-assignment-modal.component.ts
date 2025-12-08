import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskService } from '../../../Services/task.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, startWith, combineLatest, map, finalize } from 'rxjs';
import { SnackBarService } from '../../../Services/snack-bar.service';
import { WorkAssignmentService } from '../../../Services/work-assignment.service';
import { WorkerService } from '../../../Services/worker.service';
import { WorkerModel } from '../../../Models/worker.models';
import { Task } from '../../../Models/task.models';


export interface GroupedTask { skill: string; tasks: Task[]; }


@Component({
  selector: 'app-add-assignment-modal',
  standalone: false,
  templateUrl: './add-assignment-modal.component.html',
  styleUrl: './add-assignment-modal.component.scss'
})
export class AddAssignmentModalComponent {


  @Input() siteId!: number;
  @Input() assignedDate!: string;
  @Input() durationType!: 'Daily' | 'Weekly';
  @Output() assignmentAdded = new EventEmitter<void>();

  assignmentForm: FormGroup;
  isSubmitting = false;

  availableTasks$!: Observable<Task[]>;
  availableWorkers$!: Observable<WorkerModel[]>;
  filteredGroupedTasks$!: Observable<GroupedTask[]>;
  filteredWorkers$!: Observable<WorkerModel[]>;

  constructor(
    public activeModal: NgbActiveModal,
    private fb: FormBuilder,
    private taskService: TaskService,
    private workerService: WorkerService,
    private assignmentService: WorkAssignmentService,
    private snackBar: SnackBarService
  ) {
    this.assignmentForm = this.fb.group({
      taskSearch: [''],
      workerSearch: [''],
      selectedTaskId: [null, Validators.required],
      selectedWorkerId: [null, Validators.required]
    });
  }

  ngOnInit(): void {

    // this.availableTasks$ = this.taskService.getTasks();
    this.availableTasks$ = this.taskService.getTasksByDuration(this.durationType);
    this.availableWorkers$ = this.workerService.getWorkers();

    const taskSearch$ = this.assignmentForm.get('taskSearch')!.valueChanges.pipe(startWith(''));
    this.filteredGroupedTasks$ = combineLatest([this.availableTasks$, taskSearch$]).pipe(
      map(([tasks, term]) => this.groupAndFilterTasks(tasks, term))
    );

    const selectedTask$ = combineLatest([
      this.assignmentForm.get('selectedTaskId')!.valueChanges.pipe(startWith(null)),
      this.availableTasks$
    ]).pipe(map(([taskId, tasks]) => tasks.find(t => t.taskId === taskId) || null));

    const workerSearch$ = this.assignmentForm.get('workerSearch')!.valueChanges.pipe(startWith(''));
    this.filteredWorkers$ = combineLatest([selectedTask$, this.availableWorkers$, workerSearch$]).pipe(
      map(([task, workers, term]) => {
        if (!task) return [];
        return workers
          .filter(worker => this.isSkillSufficient(worker.category, task.requiredSkillLevel))
          .filter(worker => worker.subcategoryName.includes(task.subcategoryName!.toString()))
          .filter(worker => worker.fullName.toLowerCase().includes(term.toLowerCase()));
      })
    );
  }

  selectTask(taskId: number): void {
    this.assignmentForm.patchValue({ selectedTaskId: taskId, selectedWorkerId: null, workerSearch: '' });
  }

  selectWorker(workerId: number): void {
    this.assignmentForm.patchValue({ selectedWorkerId: workerId });
  }

  onConfirmAssignment(): void {
    if (this.assignmentForm.invalid) {
      this.snackBar.showError("Please select both a task and a worker.");
      return;
    }
    this.isSubmitting = true;
    const { selectedTaskId, selectedWorkerId } = this.assignmentForm.value;
    const assignment = {
      taskId: selectedTaskId,
      workerId: selectedWorkerId,
      siteId: this.siteId,
      assignedDate: this.assignedDate
    };
    this.assignmentService.createAssignment(assignment)
      .pipe(finalize(() => this.isSubmitting = false))
      .subscribe(() => {
        this.snackBar.showSuccess('Work assigned successfully!');
        this.assignmentAdded.emit();
        this.activeModal.close();
      });
  }

  private groupAndFilterTasks(tasks: Task[], term: string): GroupedTask[] {
    const filtered = term ? tasks.filter(t => t.taskName.toLowerCase().includes(term.toLowerCase())) : tasks;
    const groups: { [key: string]: Task[] } = { 'Skilled': [], 'Semi-skilled': [], 'Unskilled': [] };

    filtered.forEach(task => {

      const skillKey = (task.requiredSkillLevel === 'SemiSkilled') ? 'Semi-skilled' : task.requiredSkillLevel;
      if (groups[skillKey]) {
        groups[skillKey].push(task);
      }
    });

    return Object.keys(groups)
      .map(skill => ({ skill, tasks: groups[skill] }))
      .filter(group => group.tasks.length > 0);
  }
  private isSkillSufficient(workerSkill: string, taskSkill: string): boolean {
    const skillLevels: { [key: string]: number } = {
      'unskilled': 0,
      'semiskilled': 1,
      'semi-skilled': 1,
      'skilled': 2
    };
    const workerLevel = skillLevels[workerSkill.toLowerCase().replace('-', '')] ?? -1;
    const taskLevel = skillLevels[taskSkill.toLowerCase().replace('-', '')] ?? -1;

    return workerLevel >= taskLevel;
  }
}
