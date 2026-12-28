package com.exam.student;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import javax.crypto.SecretKey;
import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.config.TopicBuilder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;

@Configuration
public class Beans {
    @Bean
    PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }

    @Bean
    JwtEncoder jwtEncoder(SecretKey key) { return new NimbusJwtEncoder(new ImmutableSecret<>(key)); }

    @Bean
    NewTopic studentRegisteredTopic() { return TopicBuilder.name("student-registered").partitions(1).replicas(1).build(); }

    /** Creates the first admin from environment variables; nothing is hard-coded. */
    @Bean
    ApplicationRunner firstAdmin(UserRepository users, UserService service,
                                 @Value("${app.admin.email}") String email,
                                 @Value("${app.admin.password}") String password) {
        return args -> {
            if (!users.existsByEmail(email)) {
                service.create(new Dtos.Register("Administrator", email, password), Role.ADMIN);
            }
        };
    }
}
