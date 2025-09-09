package org.model;

import java.time.LocalDateTime;
import java.util.Objects;

public class Ingresso {
    private Long id;
    private Sessao sessao;
    private Cliente cliente;
    private Funcionario funcionario;
    private TipoIngresso tipo;
    private LocalDateTime dataHoraCompra;

    public Ingresso() { }

    public Ingresso(Long id, Sessao sessao, Cliente cliente, Funcionario funcionario, TipoIngresso tipo, LocalDateTime dataHoraCompra) {
        this.id = id;
        this.sessao = sessao;
        this.cliente = cliente;
        this.funcionario = funcionario;
        this.tipo = tipo;
        this.dataHoraCompra = dataHoraCompra;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Sessao getSessao() { return sessao; }
    public void setSessao(Sessao sessao) { this.sessao = sessao; }

    public Cliente getCliente() { return cliente; }
    public void setCliente(Cliente cliente) { this.cliente = cliente; }

    public Funcionario getFuncionario() { return funcionario; }
    public void setFuncionario(Funcionario funcionario) { this.funcionario = funcionario; }

    public TipoIngresso getTipo() { return tipo; }
    public void setTipo(TipoIngresso tipo) { this.tipo = tipo; }

    public LocalDateTime getDataHoraCompra() { return dataHoraCompra; }
    public void setDataHoraCompra(LocalDateTime dataHoraCompra) { this.dataHoraCompra = dataHoraCompra; }

    @Override
    public String toString() {
        return "Ingresso{" +
                "id=" + id +
                ", sessao=" + (sessao != null ? sessao.getId() : null) +
                ", cliente=" + (cliente != null ? cliente.getNome() : null) +
                ", funcionario=" + (funcionario != null ? funcionario.getNome() : null) +
                ", tipo=" + tipo +
                ", dataHoraCompra=" + dataHoraCompra +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Ingresso)) return false;
        Ingresso ingresso = (Ingresso) o;
        return Objects.equals(id, ingresso.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}
