package com.pio.nexverse.exception;

import com.pio.nexverse.constants.ExceptionMessages;

public class UserAlreadyActiveException extends RuntimeException {
    public UserAlreadyActiveException() {
        super(ExceptionMessages.USER_ALREADY_ACTIVE);
    }
}