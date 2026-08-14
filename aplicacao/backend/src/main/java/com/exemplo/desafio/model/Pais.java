package com.exemplo.desafio.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;


@Entity
@Table(name = "paises")
public class Pais {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long identificador;

    private String nome;
    private String capital;
    private String regiao;
    private String subRegiao;
    private Double area;

    public Pais(){
    }

    public void Pais(long identificador, String nome, String capital, String regiao, String subRegiao, Double area){

        this.identificador = identificador;
        this.nome = nome;
        this.capital = capital;
        this.regiao = regiao;
        this.subRegiao = subRegiao;
        this.area = area;
    }

    public long getIdentificador(){
        return identificador;
    }

    public void setIdentificador(long identificador) {
        this.identificador = identificador;
    }

    public String getNome(){
        return nome;
    }
    public void setNome(String nome){
        this.nome = nome;
    }

    public String getCapital(){
        return capital;
    }

    public void setCapital(String capital){
        this.capital = capital;
    }
    public String getRegiao(){
        return regiao;
    }
    public void setRegiao(String regiao){
        this.regiao = regiao;
    }

    public String getSubRegiao(){
        return subRegiao;
    }

    public void setSubRegiao(String subRegiao){
        this.subRegiao = subRegiao;
    }

    public Double getArea(){
        return area;
    }

    public void setArea(Double area){
        this.area = area;
    }
}
