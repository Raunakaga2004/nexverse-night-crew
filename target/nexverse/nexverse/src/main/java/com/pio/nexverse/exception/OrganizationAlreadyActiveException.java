package com.pio.nexverse.exception;

import com.pio.nexverse.constants.ExceptionMessages;

public class OrganizationAlreadyActiveException extends RuntimeException {
    public OrganizationAlreadyActiveException() {
        super(ExceptionMessages.ORGANIZATION_ALREADY_ACTIVE);
    }
}