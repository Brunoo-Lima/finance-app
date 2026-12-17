package com.dev.mastercash.dto.goal;

import com.dev.mastercash.entity.Goal;
import com.dev.mastercash.enums.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDateTime;

public record GoalResponseDTO(String id, String title, GoalCategory category,
                              BigDecimal targetValue, BigDecimal amountSaved,
                              BigDecimal monthlyContribution, GoalStatus status,
                              GoalHealth health, Instant dateFinal,
                              LocalDateTime createdAt
) {
    public static GoalResponseDTO from(Goal goal, GoalHealth health ) {
        return new GoalResponseDTO(
                goal.getId(),
                goal.getTitle(),
                goal.getCategory(),
                goal.getTargetValue(),
                goal.getAmountSaved(),
                goal.getMonthlyContribution(),
                goal.getStatus(),
                health,
                goal.getDateFinal(),
                goal.getCreatedAt()
        );
    }
}
