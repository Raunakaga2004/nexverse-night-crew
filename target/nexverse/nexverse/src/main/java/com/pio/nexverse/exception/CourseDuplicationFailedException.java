package com.pio.nexverse.exception;

import static com.pio.nexverse.constants.ExceptionMessages.COURSE_DUPLICATION_ERROR;

public class CourseDuplicationFailedException extends RuntimeException {
    public CourseDuplicationFailedException() {
        super(COURSE_DUPLICATION_ERROR);
    }
}