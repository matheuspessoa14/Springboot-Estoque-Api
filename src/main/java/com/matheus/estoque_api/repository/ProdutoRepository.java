package com.matheus.estoque_api.repository;

import com.matheus.estoque_api.model.Produto;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
}