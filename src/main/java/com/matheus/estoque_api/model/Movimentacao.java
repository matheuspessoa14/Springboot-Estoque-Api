package com.matheus.estoque_api.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Inheritance(strategy = InheritanceType.JOINED)
public abstract class Movimentacao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Integer quantidade;

    private LocalDateTime data;

    @ManyToOne
    @JoinColumn(name = "produto_id")
    @JsonIgnoreProperties({"categoria"})
    private Produto produto;

    public Movimentacao() {
        this.data = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public Integer getQuantidade() {
        return quantidade;
    }

    public LocalDateTime getData() {
        return data;
    }

    public Produto getProduto() {
        return produto;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setQuantidade(Integer quantidade) {
        this.quantidade = quantidade;
    }

    public void setData(LocalDateTime data) {
        this.data = data;
    }

    public void setProduto(Produto produto) {
        this.produto = produto;
    }
}