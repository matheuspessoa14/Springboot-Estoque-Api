package com.matheus.estoque_api.service;

import com.matheus.estoque_api.dto.MovimentacaoDTO;
import com.matheus.estoque_api.exception.ResourceNotFoundException;
import com.matheus.estoque_api.model.Entrada;
import com.matheus.estoque_api.model.Movimentacao;
import com.matheus.estoque_api.model.Produto;
import com.matheus.estoque_api.model.Saida;
import com.matheus.estoque_api.repository.MovimentacaoRepository;
import com.matheus.estoque_api.repository.ProdutoRepository;
import org.springframework.stereotype.Service;

@Service
public class MovimentacaoService {

    private final MovimentacaoRepository movimentacaoRepository;
    private final ProdutoRepository produtoRepository;

    public MovimentacaoService(MovimentacaoRepository movimentacaoRepository, ProdutoRepository produtoRepository) {
        this.movimentacaoRepository = movimentacaoRepository;
        this.produtoRepository = produtoRepository;
    }

    public Movimentacao registrarEntrada(MovimentacaoDTO dto) {
        Produto produto = produtoRepository.findById(dto.getProdutoId())
                .orElseThrow(() -> new ResourceNotFoundException("Produto não encontrado"));

        produto.setQuantidade(produto.getQuantidade() + dto.getQuantidade());
        produtoRepository.save(produto);

        Entrada entrada = new Entrada();
        entrada.setProduto(produto);
        entrada.setQuantidade(dto.getQuantidade());

        return movimentacaoRepository.save(entrada);
    }

    public Movimentacao registrarSaida(MovimentacaoDTO dto) {
        Produto produto = produtoRepository.findById(dto.getProdutoId())
                .orElseThrow(() -> new ResourceNotFoundException("Produto não encontrado"));

        if (dto.getQuantidade() <= 0) {
            throw new IllegalArgumentException("A quantidade deve ser maior que zero");
        }

        if (produto.getQuantidade() < dto.getQuantidade()) {
            throw new IllegalArgumentException("Estoque insuficiente para saída");
        }

        produto.setQuantidade(produto.getQuantidade() - dto.getQuantidade());
        produtoRepository.save(produto);

        Saida saida = new Saida();
        saida.setProduto(produto);
        saida.setQuantidade(dto.getQuantidade());

        return movimentacaoRepository.save(saida);
    }
}