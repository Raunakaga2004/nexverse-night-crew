export interface CurrentUser {
    firstName: string;
    lastName: string;
    role: "SUPER_ADMIN" | "ADMIN" | "MANAGER" | "EMPLOYEE";
    email?: string;
    phoneNumber?: string;
    departmentId?: number;
    departmentName?: string;
    organizationId?: number;
    organizationName?: string;
}