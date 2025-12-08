import { Component, inject} from '@angular/core';
import { MatSnackBarRef, MAT_SNACK_BAR_DATA } from '@angular/material/snack-bar';


export interface SnackBarData {
  message: string;
  confirmButtonText?: string;
  cancelButtonText?: string;
}
@Component({
  selector: 'app-snack-bar-with-option',
  imports: [],
  template:`
    <div class="simple-confirmation-content">
      <span class="message" [innerHTML]="data.message"></span> 
      <div class="actions">
        <button type="button" class="action-button cancel" (click)="onCancelClick()">
          {{ data.cancelButtonText || 'No' }}
        </button>
        <button type="button" class="action-button confirm" (click)="onConfirmClick()">
          {{ data.confirmButtonText || 'Yes' }}
        </button>
      </div>
    </div>
  `,
   styles: [`
    .simple-confirmation-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      gap: 16px; 
    }
    
    .actions {
      display: flex;
      gap: 8px; 
    }
    .action-button {
      padding: 6px 12px; 
      border: none;
      border-radius: 4px;
      cursor: pointer;
      min-width: 70px;
      text-align: center;
    }
    .action-button.confirm {
      background-color: #d32f2f; 
      color: white;
    }
    .action-button.cancel {
      background-color: #757575; 
      color: white;
    }
    .action-button.confirm:hover {
      background-color: #b71c1c;
    }
    .action-button.cancel:hover {
      background-color: #616161;
    }
  `]
})
export class SnackBarWithOptionComponent {

  public snackBarRef = inject(MatSnackBarRef<SnackBarWithOptionComponent>);
  public data: SnackBarData = inject(MAT_SNACK_BAR_DATA);

  onConfirmClick(): void {
    this.snackBarRef.dismissWithAction();
  }

   onCancelClick(): void {
    this.snackBarRef.dismiss();
   }
}
