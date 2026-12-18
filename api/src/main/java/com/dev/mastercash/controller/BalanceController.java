package com.dev.mastercash.controller;

import com.dev.mastercash.dto.transaction.BalanceDTO;
import com.dev.mastercash.entity.User;
import com.dev.mastercash.service.BalanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/v1/transactions/balance")
public class BalanceController {

    @Autowired
    private BalanceService service;

    @GetMapping
    public ResponseEntity<BalanceDTO> getBalance(
            @AuthenticationPrincipal User user,
            @RequestParam(required = false) LocalDate from,
            @RequestParam(required = false) LocalDate to){

        BalanceDTO balance = service.getBalance(user, from, to);
        return ResponseEntity.ok(balance);
    }

}

