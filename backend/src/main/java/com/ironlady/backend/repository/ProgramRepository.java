package com.ironlady.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ironlady.backend.model.Program;

public interface ProgramRepository extends JpaRepository<Program, Long> {
}
