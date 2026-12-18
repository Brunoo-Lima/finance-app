package com.dev.mastercash.service;

import com.dev.mastercash.dto.transaction.BalanceDTO;
import com.dev.mastercash.dto.transaction.PeriodTotalsDTO;
import com.dev.mastercash.entity.User;
import com.dev.mastercash.enums.TransactionType;
import com.dev.mastercash.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;

@Service
public class BalanceService {

    @Autowired
    private TransactionRepository repository;

    private static final ZoneId ZONE = ZoneId.of("America/Sao_Paulo");

    @Transactional(readOnly = true)
    public BalanceDTO getBalance(User user, LocalDate requestedFrom, LocalDate requestedTo){
        if (requestedFrom != null && requestedTo != null) {
            PeriodTotalsDTO period = totalsOf(user, requestedFrom, requestedTo.plusDays(1));
            BigDecimal balance = period.income().subtract(period.expense()).subtract(period.invested());
            return new BalanceDTO(period.income(), period.expense(), period.invested(), balance, period, period);
        }

        // all-time (sem período)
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

        // períodos
        LocalDate today = LocalDate.now(ZONE);
        LocalDate startCurrent = today.withDayOfMonth(1);
        LocalDate endCurrent = today.plusDays(1); //inclui hoje

        // mês anterior até o mesmo dia, pra comparação justa
        LocalDate startPrevious = startCurrent.minusMonths(1);
        int days = Math.min(today.getDayOfMonth(), startPrevious.lengthOfMonth());
        LocalDate endPrevious = startPrevious.plusDays(days);

        return new BalanceDTO(income, expense, invested, balance,
                totalsOf(user, startCurrent, endCurrent),
                totalsOf(user, startPrevious, endPrevious));
    }

    private PeriodTotalsDTO totalsOf(User user, LocalDate from, LocalDate to){
        BigDecimal income = sum(user, TransactionType.DEPOSITO, from, to);
        BigDecimal expense = sum(user, TransactionType.DESPESA, from, to);
        BigDecimal contributions = sum(user, TransactionType.INVESTIMENTO, from, to);
        BigDecimal redemptions = sum(user, TransactionType.RESGATE, from, to);

        return new PeriodTotalsDTO(income, expense, contributions.subtract(redemptions));
    }

    // all-time (sem período)
    private BigDecimal sum(User user, TransactionType type) {
        BigDecimal value = repository.sumByUserIdAndType(user.getId(), type);
        return value != null ? value : BigDecimal.ZERO;
    }

    // por período
    private BigDecimal sum(User user, TransactionType type, LocalDate from, LocalDate to) {
        Instant start = from.atStartOfDay(ZONE).toInstant();
        Instant end = to.atStartOfDay(ZONE).toInstant();

        BigDecimal value = repository.sumByUserIdAndTypeAndPeriod(user.getId(), type, start, end);
        return value != null ? value : BigDecimal.ZERO;
    }
}
