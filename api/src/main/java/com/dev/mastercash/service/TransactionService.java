package com.dev.mastercash.service;

import com.dev.mastercash.dto.transaction.*;
import com.dev.mastercash.entity.*;
import com.dev.mastercash.enums.PaymentMethod;
import com.dev.mastercash.enums.TransactionCategory;
import com.dev.mastercash.enums.TransactionType;
import com.dev.mastercash.exception.transaction.TransactionNotFoundException;
import com.dev.mastercash.repository.TransactionRepository;
import com.dev.mastercash.repository.TransactionSpecs;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository repository;

    private static final ZoneId ZONE = ZoneId.of("America/Sao_Paulo");

    @Transactional(readOnly = true)
    public Page<TransactionResponseDTO> findAllPaged( String userId,
                                                      String search,
                                                      TransactionCategory category,
                                                      TransactionType type,
                                                      PaymentMethod payment,
                                                      LocalDate from,
                                                      LocalDate to,
                                                      Pageable pageable){
        Specification<Transaction> spec = Specification
                .where(TransactionSpecs.byUser(userId))
                .and(TransactionSpecs.titleContains(search))
                .and(TransactionSpecs.categoryEq(category))
                .and(TransactionSpecs.typeEq(type))
                .and(TransactionSpecs.paymentEq(payment))
                .and(TransactionSpecs.dateFrom(from))
                .and(TransactionSpecs.dateTo(to));

        return repository.findAll(spec, pageable).map(TransactionResponseDTO::from);
    }

    @Transactional(readOnly = true)
    public TransactionResponseDTO findById(String id, User user) {
        Transaction transaction = getUserTransactionFounded(id, user);
        return TransactionResponseDTO.from(transaction);
    }

    // NÃO anotar com @Transactional: a violação de unicidade precisa
    // terminar a transação do saveAndFlush para o catch poder reconsultar.
    public TransactionResponseDTO create(TransactionCreateDTO dto, User user, String eventKey) {
        return repository.findByUserIdAndEventKey(user.getId(), eventKey)
                .map(TransactionResponseDTO::from)
                .orElseGet(() -> insert(dto, user, eventKey));
    }

    private TransactionResponseDTO insert(TransactionCreateDTO dto, User user, String key) {
        try {
            Transaction entity = new Transaction();

            copyDtoToEntity(dto, entity);
            entity.setUser(user);
            entity.setEventKey(key);

            entity = repository.saveAndFlush(entity); // flush força a violação aqui

            return TransactionResponseDTO.from(entity);
        } catch (DataIntegrityViolationException e) {
            // Requisição concorrente com a mesma chave ganhou a corrida
            return repository.findByUserIdAndEventKey(user.getId(), key)
                    .map(TransactionResponseDTO::from)
                    .orElseThrow(() -> e);
        }
    }

    @Transactional
    public TransactionResponseDTO update(
            String id,
            TransactionUpdateDTO dto,
            User user
    ) {
        Transaction transaction = getUserTransactionFounded(id, user);

        patchDtoToEntity(dto, transaction);

        return TransactionResponseDTO.from(transaction);
    }

    @Transactional
    public void delete(String id, User user) {
        Transaction transaction = getUserTransactionFounded(id, user);
        repository.delete(transaction);
    }

    @Transactional(readOnly = true)
    public List<CategoryTotalDTO> totalsByCategory(String userId, LocalDate start, LocalDate end) {
        LocalDate today = LocalDate.now(ZONE);
        LocalDate s = start != null ? start : today.withDayOfMonth(1);
        LocalDate e = end != null ? end : today.withDayOfMonth(today.lengthOfMonth());

        if (s.isAfter(e)) {
            throw new IllegalArgumentException("start must be before or equal to end");
        }

        Instant from = s.atStartOfDay(ZONE).toInstant();
        Instant to = e.plusDays(1).atStartOfDay(ZONE).toInstant();
        return repository.sumByCategory(userId, from, to);
    }

    private Transaction getUserTransactionFounded(String id, User user) {
        return repository
                .findByIdAndUserId(id, user.getId())
                .orElseThrow(TransactionNotFoundException::new);
    }

    private void copyDtoToEntity(TransactionCreateDTO dto, Transaction entity) {
        entity.setTitle(dto.getTitle());
        entity.setAmount(dto.getAmount());
        entity.setCategory(dto.getCategory());
        entity.setType(dto.getType());
        entity.setPayment(dto.getPayment());
        entity.setDate(dto.getDate());
    }

    private void patchDtoToEntity(TransactionUpdateDTO dto, Transaction entity) {
        if (dto.getTitle() != null) {
            entity.setTitle(dto.getTitle());
        }

        if (dto.getAmount() != null) {
            entity.setAmount(dto.getAmount());
        }

        if (dto.getCategory() != null) {
            entity.setCategory(dto.getCategory());
        }

        if (dto.getType() != null) {
            entity.setType(dto.getType());
        }

        if (dto.getPayment() != null) {
            entity.setPayment(dto.getPayment());
        }

        if (dto.getDate() != null) {
            entity.setDate(dto.getDate());
        }
    }
}
