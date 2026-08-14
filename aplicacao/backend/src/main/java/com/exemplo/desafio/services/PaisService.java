package com.exemplo.desafio.services;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import com.exemplo.desafio.model.Pais;
import com.exemplo.desafio.repository.PaisRepo;

import java.util.List;


@Service
public class PaisService {

    @Autowired
    private PaisRepo paisRepo;

    // Criar Novo País
    public Pais criarNovoPais(Pais pais){
        return paisRepo.save(pais);
    }

    // Listar todos paises
    public List<Pais> listarTodosPaises(){
        return paisRepo.findAll();
    }

    // Listar todos pais e ordenar segundo uma das propriedades
    public List<Pais> listarPaisesPorOrdem(String criterio, String ordem){
        String campo = null;
        Sort.Direction direccao = null;
        if("desc".equalsIgnoreCase(ordem)){
            direccao = Sort.Direction.DESC;
        } else {
            direccao = Sort.Direction.ASC;
        }

        // Se o critério for igual à um dos campos da tabela de paises ordene
        // pelo critério, caso contrário ordene pelo identificador
        if(criterio != null && !criterio.isBlank()){
            campo = criterio;
        } else{
            campo = "identificador";
        }
        return paisRepo.findAll(Sort.by(direccao, campo));
    }

    // Modificar dados de um pais anteriormente criado
    public Pais modificarPais(Long identificador, final Pais novosDadosDoPais){
        return paisRepo.findById(identificador).map(pais -> {
            pais.setNome(novosDadosDoPais.getNome());
            pais.setCapital(novosDadosDoPais.getCapital());
            pais.setRegiao(novosDadosDoPais.getRegiao());
            pais.setSubRegiao(novosDadosDoPais.getSubRegiao());
            pais.setArea(novosDadosDoPais.getArea());
            return paisRepo.save(pais);
        }).orElseThrow(() -> new RuntimeException("O País com o identificador" + identificador + ", não foi encontrado."));
    }

    // Eliminar pais anteriormente criado
    public void eliminarPais(Long identificador){
        /*
        if(!paisRepo.findById(id)){
            throw new RuntimeException("O Pais com o identificador: " + identificador + ", não foi encontrado");
        }
        */
        paisRepo.deleteById(identificador);
    }


}
