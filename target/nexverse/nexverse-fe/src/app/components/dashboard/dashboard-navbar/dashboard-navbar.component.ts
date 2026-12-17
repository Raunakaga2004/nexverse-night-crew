import { Component, Input, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MATERIAL_IMPORTS } from '../../../core/material/matrerial';
import { CurrentUser } from '../../../core/models/current-user.model';
import { environment } from '../../../../environments/environment.development';
import { AuthService } from '../../../core/services/auth.service';
import { CurrentUserService } from '../../../core/services/current-user.service';
import { MatDialog } from '@angular/material/dialog';
import { ProfileDialogComponent } from '../../user/dialog/profile-dialog/profile-dialog.component';
import { ChangePasswordDialogComponent } from '../../user/dialog/change-password-dialog/change-password-dialog.component';

@Component({
  selector: 'app-dashboard-navbar',
  imports: [MATERIAL_IMPORTS, RouterLink],
  templateUrl: './dashboard-navbar.component.html',
  styleUrl: './dashboard-navbar.component.scss'
})
export class DashboardNavbarComponent implements OnInit {
  profileImageUrl: string | undefined;
  imageError = false;
  @Input({ required: true })
  currentUser!: CurrentUser;
  companyLogoUrl: string = `${environment.apiUrl}/user/organization/logo`;
  constructor(
    private authService: AuthService, 
    private router: Router, 
    private currentUserService: CurrentUserService,
    private dialog: MatDialog
  ) { }
  ngOnInit(): void {
    this.profileImageUrl = `${environment.apiUrl}/user/profile-image`
  }
  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigateByUrl("/login");
        this.currentUserService.clear();
      }
    });
  }

  onImageError():void {
    this.imageError = true;
  }
  
  openProfile(): void {
    this.dialog.open(ProfileDialogComponent, {
      data: this.currentUser,
      panelClass: "dialog-box"
    });
  }

  openChangePassword(): void {
    this.dialog.open(ChangePasswordDialogComponent, {
      panelClass: "dialog-box"
    });
  }
}