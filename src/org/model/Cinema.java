package org.model;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

public class Cinema {
    private Long id;
    private String nome;
    private List<Sala> salas;
    private List<Filme> filmes;

    public Cinema() {
        this.salas = new ArrayList<>();
        this.filmes = new ArrayList<>();
    }

    public Cinema(Long id, String nome) {
        this();
        this.id = id;
        this.nome = nome;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public List<Sala> getSalas() { return salas; }
    public void setSalas(List<Sala> salas) { this.salas = salas; }

    public List<Filme> getFilmes() { return filmes; }
    public void setFilmes(List<Filme> filmes) { this.filmes = filmes; }

    @Override
    public String toString() {
        return "Cinema{" +
                "id=" + id +
                ", nome='" + nome + '\'' +
                ", salas=" + salas.size() +
                ", filmes=" + filmes.size() +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Cinema)) return false;
        Cinema cinema = (Cinema) o;
        return Objects.equals(id, cinema.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}
