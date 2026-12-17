package com.dev.mastercash.repository;

import com.dev.mastercash.entity.Transaction;
import com.dev.mastercash.enums.PaymentMethod;
import com.dev.mastercash.enums.TransactionCategory;
import com.dev.mastercash.enums.TransactionType;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDate;

public final class TransactionSpecs {

    private TransactionSpecs() {}

    public static Specification<Transaction> byUser(String userId) {
        return (root, q, cb) -> cb.equal(root.get("user").get("id"), userId);
    }

    public static Specification<Transaction> titleContains(String search) {
        return (root, q, cb) -> search == null || search.isBlank()
                ? null
                : cb.like(cb.lower(root.get("title")), "%" + search.trim().toLowerCase() + "%");
    }

    public static Specification<Transaction> categoryEq(TransactionCategory category) {
        return (root, q, cb) -> category == null ? null : cb.equal(root.get("category"), category);
    }

    public static Specification<Transaction> typeEq(TransactionType type) {
        return (root, q, cb) -> type == null ? null : cb.equal(root.get("type"), type);
    }

    public static Specification<Transaction> paymentEq(PaymentMethod payment) {
        return (root, q, cb) -> payment == null ? null : cb.equal(root.get("payment"), payment);
    }

    public static Specification<Transaction> dateFrom(LocalDate from) {
        return (root, q, cb) -> from == null ? null : cb.greaterThanOrEqualTo(root.get("date"), from);
    }

    public static Specification<Transaction> dateTo(LocalDate to) {
        return (root, q, cb) -> to == null ? null : cb.lessThanOrEqualTo(root.get("date"), to);
    }
}