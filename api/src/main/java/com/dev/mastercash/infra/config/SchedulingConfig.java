package com.dev.mastercash.infra.config;

import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;

//ligar o agendador de tarefas
@Configuration
@EnableScheduling
@ConditionalOnProperty(name = "app.scheduling.enabled",
        havingValue = "true", matchIfMissing = true) //em teste, colocar false no lugar do enabled
public class SchedulingConfig {}