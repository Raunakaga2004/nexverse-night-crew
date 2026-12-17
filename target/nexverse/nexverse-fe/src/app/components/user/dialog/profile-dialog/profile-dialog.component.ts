import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CurrentUser } from '../../../../core/models/current-user.model';
import { environment } from '../../../../../environments/environment.development';
import { MATERIAL_IMPORTS } from '../../../../core/material/matrerial';
import { UserService } from '../../../../core/services/user.service';
import { CurrentUserService } from '../../../../core/services/current-user.service';
import { LowerCasePipe, TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-profile-dialog',
  imports: [MATERIAL_IMPORTS, TitleCasePipe, LowerCasePipe],
  templateUrl: './profile-dialog.component.html',
  styleUrl: './profile-dialog.component.scss'
})
export class ProfileDialogComponent {
  profileImageUrl = `${environment.apiUrl}/user/profile-image?t=${Date.now()}`;
  uploading = false;

  get initials(): string {
    return this.user.firstName.charAt(0).toUpperCase();
  }

  constructor(
    @Inject(MAT_DIALOG_DATA) public user: CurrentUser,
    private dialogRef: MatDialogRef<ProfileDialogComponent>,
    private userService: UserService,
    private currentUserService: CurrentUserService
  ) { }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) {
      return;
    }
    const file = input.files[0];
    input.value = '';
    this.uploading = true;
    this.userService.updateProfileImage(file).subscribe({
      next: () => {
        this.uploading = false;
        this.user = { ...this.user };
        this.profileImageUrl = `${environment.apiUrl}/user/profile-image?t=${Date.now()}`;
        this.currentUserService.setCurrentUser(this.user);
      },
      error: () => this.uploading = false
    });
  }

  close(): void {
    this.dialogRef.close();
  }
}