import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MATERIAL_IMPORTS } from '../../../../core/material/matrerial';
import { UserService } from '../../../../core/services/user.service';
import { SnackbarService } from '../../../../core/services/snackbar.service';
import { MatDialogRef } from '@angular/material/dialog';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorResponse } from '../../../../core/models/error-response.model';

@Component({
  selector: 'app-change-password-dialog',
  imports: [ReactiveFormsModule, MATERIAL_IMPORTS,],
  templateUrl: './change-password-dialog.component.html',
  styleUrl: './change-password-dialog.component.scss'
})
export class ChangePasswordDialogComponent {
  submitting = false;
  errorMessage?: string;
  form!: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private userService: UserService,
    private snackbarService: SnackbarService,
    protected dialogRef: MatDialogRef<ChangePasswordDialogComponent>
  ) {
    this.form = this.formBuilder.group({
      oldPassword: ['', Validators.required],
      newPassword: ['', [
        Validators.required,
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/)
      ]],
      confirmPassword: ['', Validators.required]
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { oldPassword, newPassword, confirmPassword } = this.form.getRawValue();
    if (newPassword !== confirmPassword) {
      this.form.get('confirmPassword')?.setErrors({ passwordMismatch: true });
      return;
    }
    this.submitting = true;
    this.userService.changePassword(oldPassword!, newPassword!).subscribe({
      next: () => {
        this.submitting = false;
        this.snackbarService.success('Password changed successfully.');
        this.dialogRef.close();
      },
      error: (error: HttpErrorResponse) => {
        this.submitting = false;
        this.errorMessage = (error.error as ErrorResponse).message;
      }
    });
  }
}
