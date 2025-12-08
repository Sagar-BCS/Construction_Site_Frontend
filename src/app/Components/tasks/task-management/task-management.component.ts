import { Component, TemplateRef, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Observable, BehaviorSubject, switchMap, finalize, tap, shareReplay, map, of } from 'rxjs';
import { SnackBarService } from '../../../Services/snack-bar.service';
import {  TaskService } from '../../../Services/task.service';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { Task, CreateTask } from '../../../Models/task.models';

@Component({
  selector: 'app-task-management',
  standalone: false,
  templateUrl: './task-management.component.html',
  styleUrl: './task-management.component.scss'
})
export class TaskManagementComponent {

  @ViewChild('taskModalContent') private modalContent!: TemplateRef<any>;
  private activeModal!: NgbModalRef;

  tasks$!: Observable<Task[]>;
  dailyTasks$!: Observable<Task[]>;
  weeklyTasks$!: Observable<Task[]>;
  isLoading$!: Observable<boolean>;
  isLoading = true; 
  taskForm: FormGroup;
  isSubmitting = false;
  isEditMode = false;
  private currentTaskId: number | null = null;



  skillLevels = [
    { id: 0, name: 'Unskilled' },
    { id: 1, name: 'SemiSkilled' },
    { id: 2, name: 'Skilled' },
  ];
  durationTypes = [
    { id: 0, name: 'Daily' },
    { id: 1, name: 'Weekly' }
  ];

  private refresh$ = new BehaviorSubject<void>(undefined);

  constructor(
    private taskService: TaskService,
    private fb: FormBuilder,
    private snackBar: SnackBarService,
    private modalService: NgbModal

  ) {
    this.taskForm = this.fb.group({
      taskName: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      requiredSkillLevel: [null, Validators.required],
      subcategoryIdOrName: [null],
      durationType: [0, Validators.required]
    });
  }

  ngOnInit(): void {

    this.refresh$.pipe(
      tap(() => this.isLoading = true), 
      switchMap(() => this.taskService.getTasks())
    ).subscribe(allTasks => {
      this.isLoading = false;
  
      this.dailyTasks$ = of(allTasks.filter(t => t.durationType === 'Daily'));
      this.weeklyTasks$ = of(allTasks.filter(t => t.durationType === 'Weekly'));
    });
  }



  openModal(task?: Task): void {
    this.isEditMode = !!task;
    this.taskForm.reset();
    if (task) {
      this.currentTaskId = task.taskId;
      
      const skill = this.skillLevels.find(s => s.name === task.requiredSkillLevel);
      // this.taskForm.patchValue({ ...task, requiredSkill: skill?.id });
      
       this.taskForm.patchValue({
          taskName: task.taskName,
          description: task.description,
          requiredSkillLevel: skill?.id,
          subcategoryIdOrName: task.subcategoryName,
          durationType: task.durationType === 'Daily' ? 0 : 1
        });
    } else {
      this.currentTaskId = null;
    }
    // console.log(this.taskForm.value);
    
    this.activeModal = this.modalService.open(this.modalContent, { centered: true });
  }

  onSubmit(): void {
    if (this.taskForm.invalid) {
      this.snackBar.showError('Please fill in all required fields.');
      this.taskForm.markAllAsTouched();
      return;
    }
    this.isSubmitting = true;
    const formValue = this.taskForm.value;
    const payload: CreateTask = {
      taskName: formValue.taskName,
      description: formValue.description,
      requiredSkillLevel: formValue.requiredSkillLevel,
      
      subcategoryName: typeof formValue.subcategoryIdOrName === 'string' ? formValue.subcategoryIdOrName : null,
      subcategoryId: typeof formValue.subcategoryIdOrName === 'number' ? formValue.subcategoryIdOrName : null,
      durationType: formValue.durationType
    };
    console.log(payload);
    
    const operation = this.isEditMode
      ? this.taskService.updateTask(this.currentTaskId!, payload)
      : this.taskService.createTask(payload);

    operation.pipe(finalize(() => this.isSubmitting = false)).subscribe(() => {
      this.snackBar.showSuccess(`Task ${this.isEditMode ? 'updated' : 'added'} successfully!`);
      this.activeModal.close();
      this.refresh$.next();
    });
  }

  onDelete(task: Task): void {
    this.snackBar.optionSnackbar(`Delete "${task.taskName}"?`, 'Delete').subscribe(confirmed => {
      if (confirmed) {
        this.taskService.deleteTask(task.taskId).subscribe(() => {
          this.snackBar.showSuccess('Task deleted.');
          this.refresh$.next();
        });
      }
    });
  }
}
