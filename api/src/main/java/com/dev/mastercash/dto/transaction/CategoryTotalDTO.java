package com.dev.mastercash.dto.transaction;

import com.dev.mastercash.enums.TransactionCategory;
import java.math.BigDecimal;

public record CategoryTotalDTO(TransactionCategory category, BigDecimal total) {}