package com.backend.studentmanagemntcoursesystem.exception;

public class AlreadyEnrolledException extends RuntimeException {

    public AlreadyEnrolledException(String message) {
        super(message);
    }
}