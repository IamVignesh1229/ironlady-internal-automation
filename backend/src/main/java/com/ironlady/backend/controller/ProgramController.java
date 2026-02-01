package com.ironlady.backend.controller;

import java.util.List;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import com.ironlady.backend.model.Program;
import com.ironlady.backend.repository.ProgramRepository;

@RestController
@RequestMapping("/api/programs")
@CrossOrigin(origins = "http://localhost:3000")
public class ProgramController {

    @Autowired
    private ProgramRepository repo;

    @PostMapping
    public Program create(@RequestBody Program p) {
        return repo.save(p);
    }

    @GetMapping
    public List<Program> getAll() {
        return repo.findAll();
    }
}
