package com.dev.mastercash.utils;

import com.dev.mastercash.entity.Goal;
import com.dev.mastercash.enums.GoalHealth;
import com.dev.mastercash.enums.GoalStatus;
import org.springframework.stereotype.Component;

import java.math.RoundingMode;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;

@Component
public class GoalHealthCalculator {

    private static final ZoneId ZONE = ZoneId.of("America/Sao_Paulo");

    public GoalHealth calculate(Goal goal, Instant now) {
        if(goal.getStatus() != GoalStatus.IN_PROGRESS) return null;

        LocalDate today = now.atZone(ZONE).toLocalDate();
        LocalDate start = goal.getCreatedAt().toLocalDate();
        LocalDate deadline = goal.getDateFinal().atZone(ZONE).toLocalDate();

        if(today.isAfter(deadline)) return GoalHealth.OVERDUE;

        long totalDays = ChronoUnit.DAYS.between(start, deadline);
        long elapsedDays = ChronoUnit.DAYS.between(start, today);

        if(totalDays <= 0) return GoalHealth.CRITICAL;
        if(elapsedDays <= 0) return GoalHealth.ON_TRACK;

        double expected = (double) elapsedDays / totalDays;
        double actual = goal.getAmountSaved()
                .divide(goal.getTargetValue(), 4, RoundingMode.HALF_UP)
                .doubleValue();

        double ratio = actual / expected;

        if(ratio >= 0.9) return GoalHealth.ON_TRACK;
        if(ratio >= 0.6) return GoalHealth.AT_RISK;

        return GoalHealth.CRITICAL;
    }
}
