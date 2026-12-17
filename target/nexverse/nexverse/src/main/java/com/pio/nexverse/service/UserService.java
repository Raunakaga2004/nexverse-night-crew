package com.pio.nexverse.service;

import com.pio.nexverse.dto.UserDetailsDTO;
import org.springframework.core.io.Resource;
import org.springframework.web.multipart.MultipartFile;

public interface UserService {
    void changePassword(String oldPassword, String newPassword);

    UserDetailsDTO getMe();

    Resource getOrganizationLogo();

    Resource getProfileImage();

    void updateProfileImage(MultipartFile profileImage);
}