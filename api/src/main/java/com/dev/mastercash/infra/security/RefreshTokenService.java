package com.dev.mastercash.infra.security;

import com.dev.mastercash.entity.RefreshToken;
import com.dev.mastercash.exception.auth.InvalidRefreshTokenException;
import com.dev.mastercash.repository.RefreshTokenRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.HexFormat;

@Service
public class RefreshTokenService {

    private static final long REFRESH_DAYS = 7;
    private final SecureRandom random = new SecureRandom();

    @Autowired
    private RefreshTokenRepository repository;

    public record Issued(String rawToken, String userId) {}

    @Transactional
    public String create(String userId) {
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);
        String raw = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);

        RefreshToken entity = new RefreshToken();
        entity.setUserId(userId);
        entity.setTokenHash(hash(raw));
        entity.setExpiresAt(Instant.now().plus(REFRESH_DAYS, ChronoUnit.DAYS));
        repository.save(entity);

        return raw;
    }

    @Transactional(noRollbackFor = InvalidRefreshTokenException.class)
    public Issued rotate(String raw){
        RefreshToken current = repository.findByTokenHash(hash(raw))
                .orElseThrow(() -> new InvalidRefreshTokenException());

        if(current.isRevoked()){
            // token já usado: possível roubo -> derruba todas as sessões do usuário
            repository.revokeAllByUserId(current.getUserId());
            throw new InvalidRefreshTokenException();
        }

        if(current.getExpiresAt().isBefore(Instant.now())){
            throw new InvalidRefreshTokenException();
        }

        current.setRevoked(true);
        String newRaw = create(current.getUserId());
        return new Issued(newRaw, current.getUserId());
    }

    @Transactional
    public void revoke(String raw){
        repository.findByTokenHash(hash(raw)).ifPresent(t -> t.setRevoked(true));
    }

    private String hash(String raw) {
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256")
                    .digest(raw.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        }catch (NoSuchAlgorithmException e){
            throw new IllegalStateException(e);
        }
    }
}
