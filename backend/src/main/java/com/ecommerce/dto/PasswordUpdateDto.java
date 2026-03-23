package com.ecommerce.dto;

import jakarta.validation.constraints.NotBlank;

public class PasswordUpdateDto {
    @NotBlank
    private String oldPassword;

    @NotBlank
    private String newPassword;

    public PasswordUpdateDto() {
    }

    public String getOldPassword() {
        return oldPassword;
    }

    public void setOldPassword(String oldPassword) {
        this.oldPassword = oldPassword;
    }

    public String getNewPassword() {
        return newPassword;
    }

    public void setNewPassword(String newPassword) {
        this.newPassword = newPassword;
    }
}
