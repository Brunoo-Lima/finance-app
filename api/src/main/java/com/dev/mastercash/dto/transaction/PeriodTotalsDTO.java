package com.dev.mastercash.dto.transaction;

import java.math.BigDecimal;

public record PeriodTotalsDTO(BigDecimal income, BigDecimal expense, BigDecimal invested) {}
