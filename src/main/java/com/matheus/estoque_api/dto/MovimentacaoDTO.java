package com.matheus.estoque_api.dto;

public class MovimentacaoDTO {

    private Long produtoId;
    private Integer quantidade;

    public MovimentacaoDTO() {
    }

    public MovimentacaoDTO(Long produtoId, Integer quantidade) {
        this.produtoId = produtoId;
        this.quantidade = quantidade;
    }

    public Long getProdutoId() {
        return produtoId;
    }

    public Integer getQuantidade() {
        return quantidade;
    }

    public void setProdutoId(Long produtoId) {
        this.produtoId = produtoId;
    }

    public void setQuantidade(Integer quantidade) {
        this.quantidade = quantidade;
    }
}