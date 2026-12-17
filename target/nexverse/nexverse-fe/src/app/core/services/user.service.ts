import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { ApiResponse } from '../models/api-response.model';
import { CurrentUser } from '../models/current-user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private url = `${environment.apiUrl}/user`;

  constructor(private http: HttpClient) { }

  getCurrentUser() {
    return this.http.get<ApiResponse<CurrentUser>>(`${this.url}/me`);
  }

  changePassword(oldPassword: string, newPassword: string) {
    return this.http.patch<ApiResponse<void>>(`${this.url}/change-password`, { oldPassword, newPassword });
  }

  updateProfileImage(profileImage: File) {
    const formData = new FormData();
    formData.append('profileImage', profileImage);
    return this.http.patch<ApiResponse<void>>(`${this.url}/profile-image`, formData);
  }
}