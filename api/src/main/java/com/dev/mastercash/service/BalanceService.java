package com.dev.mastercash.service;

import com.dev.mastercash.dto.transaction.BalanceDTO;
import com.dev.mastercash.entity.User;
import com.dev.mastercash.enums.TransactionType;
import com.dev.mastercash.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
public class BalanceService {

    @Autowired
    private TransactionRepository repository;

    @Transactional(readOnly = true)
    public BalanceDTO getBalance(User user){

        BigDecimal income = sum(user, TransactionType.DEPOSITO);
        BigDecimal expense = sum(user, TransactionType.DESPESA);
        BigDecimal contributions = sum(user, TransactionType.INVESTIMENTO);
        BigDecimal redemptions = sum(user, TransactionType.RESGATE);

        BigDecimal invested = contributions.subtract(redemptions);

        // saldo disponível: o que entrou - o que gastou - o que foi pra investimento + o que voltou
        BigDecimal balance = income
                .subtract(expense)
                .subtract(contributions)
                .add(redemptions);

        return new BalanceDTO(income, expense, invested, balance);
    }

    private BigDecimal sum(User user, TransactionType type) {

        BigDecimal value = repository.sumByUserIdAndType(user.getId(), type);
        return value != null ? value : BigDecimal.ZERO;
    }
}
