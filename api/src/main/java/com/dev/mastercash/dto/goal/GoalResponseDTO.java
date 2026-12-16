package com.dev.mastercash.dto.goal;

import com.dev.mastercash.entity.Goal;
import com.dev.mastercash.enums.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDateTime;

public record GoalResponseDTO(String id, String title, GoalCategory category,
                              BigDecimal targetValue, BigDecimal amountSaved,
                              BigDecimal monthlyContribution, GoalStatus status, Instant dateFinal, LocalDateTime createdAt
) {
    public static GoalResponseDTO from(Goal goal) {
        return new GoalResponseDTO(
                goal.getId(),
                goal.getTitle(),
                goal.getCategory(),
                goal.getTargetValue(),
                goal.getAmountSaved(),
                goal.getMonthlyContribution(),
                goal.getStatus(),
                goal.getDateFinal(),
                goal.getCreatedAt()
        );
    }
}
