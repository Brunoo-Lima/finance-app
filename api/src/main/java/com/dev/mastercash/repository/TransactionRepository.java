package com.dev.mastercash.repository;

import com.dev.mastercash.dto.transaction.CategoryTotalDTO;
import com.dev.mastercash.entity.Transaction;
import com.dev.mastercash.enums.TransactionType;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface TransactionRepository
        extends JpaRepository<Transaction, String>, JpaSpecificationExecutor<Transaction> {

    Page<Transaction> findByUserId(String userId, Pageable pageable);

    Optional<Transaction> findByUserIdAndEventKey(String userId, String eventKey);

    Optional<Transaction> findByIdAndUserId(
            String id,
            String userId
    );

    @Query("""
        SElECT SUM (t.amount)
        FROM Transaction t
        WHERE t.user.id = :userId
        AND t.type =:type
    """)
    BigDecimal sumByUserIdAndType(String userId, TransactionType type);

    @Query("""
        SELECT COALESCE(SUM(t.amount), 0)
        FROM Transaction t
        WHERE t.user.id = :userId
            AND t.type = :type
            AND t.date >= :from
            AND t.date < :to
    """)
    BigDecimal sumByUserIdAndTypeAndPeriod(
            @Param("userId") String userId,
            @Param("type") TransactionType type,
            @Param("from") Instant from,
            @Param("to") Instant to);

    //Com SELECT new ..., o Hibernate já devolve List<CategoryTotalDto> pronto
    @Query("""
        SELECT new com.dev.mastercash.dto.transaction.CategoryTotalDTO(t.category, SUM(t.amount))
        FROM Transaction t
        WHERE t.type = com.dev.mastercash.enums.TransactionType.DESPESA
          AND t.user.id = :userId
          AND t.date >= :start
          AND t.date < :end
        GROUP BY t.category
        ORDER BY SUM(t.amount) DESC
    """)
    List<CategoryTotalDTO> sumByCategory(
            @Param("userId") String userId,
            @Param("start") Instant start,
            @Param("end") Instant end);

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query(value = "DELETE FROM transactions WHERE user_id = :userId", nativeQuery = true)
    void deleteByUser(@Param("userId") String userId);
}
