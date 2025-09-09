package org.model;

import java.time.LocalDateTime;
import java.util.Objects;

public class Sessao {
    private Long id;
    private Filme filme;
    private Sala sala;
    private LocalDateTime inicio;
    private LocalDateTime fim;

    public Sessao() { }

    public Sessao(Long id, Filme filme, Sala sala, LocalDateTime inicio, LocalDateTime fim) {
        this.id = id;
        this.filme = filme;
        this.sala = sala;
        this.inicio = inicio;
        this.fim = fim;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Filme getFilme() { return filme; }
    public void setFilme(Filme filme) { this.filme = filme; }

    public Sala getSala() { return sala; }
    public void setSala(Sala sala) { this.sala = sala; }

    public LocalDateTime getInicio() { return inicio; }
    public void setInicio(LocalDateTime inicio) { this.inicio = inicio; }

    public LocalDateTime getFim() { return fim; }
    public void setFim(LocalDateTime fim) { this.fim = fim; }

    @Override
    public String toString() {
        return "Sessao{" +
                "id=" + id +
                ", filme=" + (filme != null ? filme.getTitulo() : null) +
                ", sala=" + (sala != null ? sala.getNome() : null) +
                ", inicio=" + inicio +
                ", fim=" + fim +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Sessao)) return false;
        Sessao sessao = (Sessao) o;
        return Objects.equals(id, sessao.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}
