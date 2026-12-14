package com.dev.mastercash.dto;

import org.springframework.http.HttpStatus;

import java.time.LocalDateTime;
import java.util.Map;

public record ApiErrorDTO(
        int status,
        String code,
        String message,
        Map<String, String> errors,
        LocalDateTime timestamp
) {
    // Erro de negócio
    public ApiErrorDTO(
            HttpStatus status,
            String code,
            String message
    ) {
        this(
            status.value(),
            code,
            message,
            Map.of(),
            LocalDateTime.now()
        );
    }

    // Erro de validação
    public ApiErrorDTO(
            HttpStatus status,
            String code,
            String message,
            Map<String, String> errors
    ) {
        this(
            status.value(),
            code,
            message,
            errors == null ? Map.of() : errors,
            LocalDateTime.now()
        );
    }
}