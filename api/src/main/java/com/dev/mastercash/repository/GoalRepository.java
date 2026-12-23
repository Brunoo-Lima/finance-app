package com.dev.mastercash.repository;

import com.dev.mastercash.entity.Goal;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface GoalRepository extends JpaRepository<Goal, String> {

    Page<Goal> findByUserId(String userId, Pageable pageable);

    Optional<Goal> findByUserIdAndEventKey(String userId, String eventKey);

    Optional<Goal> findByIdAndUserId(
            String id,
            String userId
    );

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query(value = "DELETE FROM goals WHERE user_id = :userId", nativeQuery = true)
    void deleteByUser(@Param("userId") String userId);
}
