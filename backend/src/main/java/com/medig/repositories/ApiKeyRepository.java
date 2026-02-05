package com.medig.repositories;

import com.medig.models.ApiKey;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ApiKeyRepository extends JpaRepository<ApiKey, Long> {
    Optional<ApiKey> findByKeyValue(String keyValue);

    java.util.List<ApiKey> findByUser(com.medig.models.User user);
}
