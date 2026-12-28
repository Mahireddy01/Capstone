package com.exam.marks;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication(scanBasePackages = "com.exam")
@EnableFeignClients
public class MarksApplication {
    public static void main(String[] args) {
        SpringApplication.run(MarksApplication.class, args);
    }
}
