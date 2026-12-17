package com.pio.nexverse.dto;

import com.pio.nexverse.enums.Role;
import lombok.Data;

@Data
public class UserDetailsDTO {
    private String firstName;
    private String lastName;
    private Role role;
    private String email;
    private String phoneNumber;
    private String employeeCode;
    private Long departmentId;
    private String departmentName;
    private Long organizationId;
    private String organizationName;
}