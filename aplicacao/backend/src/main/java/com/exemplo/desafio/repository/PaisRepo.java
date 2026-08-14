package com.exemplo.desafio.repository;

import com.exemplo.desafio.model.Pais;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PaisRepo extends JpaRepository<Pais, Long>{
}
