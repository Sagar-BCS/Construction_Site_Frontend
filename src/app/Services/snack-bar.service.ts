import { inject, Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarRef } from '@angular/material/snack-bar';
import { map, Observable, take } from 'rxjs';
import { SnackBarData, SnackBarWithOptionComponent } from '../Components/snack-bar-with-option.component';

@Injectable({
  providedIn: 'root'
})
export class SnackBarService {
  private snackBar = inject(MatSnackBar);
  constructor() { }

  showSuccess(message: string, duration: number = 5000): void {
    this.snackBar.open(message, 'CLOSE', {
      duration,
      panelClass: ['success-snackbar'],
      horizontalPosition: 'center',
      verticalPosition: 'top'
    });
  }

  showError(message: string, duration: number = 5000): void {
    this.snackBar.open(message, 'CLOSE', {
      duration,
      panelClass: ['error-snackbar'],
      horizontalPosition: 'center',
      verticalPosition: 'top'
    });
  }

  showWarning(message: string, duration: number = 5000): void {
    this.snackBar.open(message, 'CLOSE', {
      duration,
      panelClass: ['warning-snackbar'],
      horizontalPosition: 'center',
      verticalPosition: 'top'
    });
  }


  optionSnackbar(
    message: string,
    confirmButtonText: string = 'Yes',
    cancelButtonText: string = 'No',
    duration: number = 0): Observable<boolean> {
    const data: SnackBarData = {
      message,
      confirmButtonText,
      cancelButtonText
    };
    const snackBarRef: MatSnackBarRef<SnackBarWithOptionComponent> = this.snackBar.openFromComponent(
      SnackBarWithOptionComponent,
      {
        data: data,
        duration: duration,
        panelClass: ['option-snackbar'],
        horizontalPosition: 'center',
        verticalPosition: 'top',
      }
    );

    return snackBarRef.afterDismissed().pipe(
      map(dismissEvent => dismissEvent.dismissedByAction === true),
      take(1)
    );
  }
}
