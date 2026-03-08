package com.matheus.estoque_api.controller;

import com.matheus.estoque_api.dto.MovimentacaoDTO;
import com.matheus.estoque_api.model.Movimentacao;
import com.matheus.estoque_api.service.MovimentacaoService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/movimentacoes")
public class MovimentacaoController {

    private final MovimentacaoService movimentacaoService;

    public MovimentacaoController(MovimentacaoService movimentacaoService) {
        this.movimentacaoService = movimentacaoService;
    }

    @PostMapping("/entrada")
    public Movimentacao registrarEntrada(@RequestBody MovimentacaoDTO dto) {
        return movimentacaoService.registrarEntrada(dto);
    }

    @PostMapping("/saida")
    public Movimentacao registrarSaida(@RequestBody MovimentacaoDTO dto) {
        return movimentacaoService.registrarSaida(dto);
    }
}