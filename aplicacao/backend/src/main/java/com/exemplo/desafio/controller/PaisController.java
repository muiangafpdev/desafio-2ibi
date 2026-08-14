package com.exemplo.desafio.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.exemplo.desafio.services.PaisService;
import com.exemplo.desafio.model.Pais;
import java.util.List;

@RestController
@RequestMapping("/api/paises")
@CrossOrigin
public class PaisController {

    @Autowired
    private PaisService paisService;

    // Criar novo pais
    @PostMapping
    public ResponseEntity<String> criarNovoPais(@RequestBody Pais pais){

        try {
            paisService.criarNovoPais(pais);
            return new ResponseEntity<>("País criado com sucesso!", HttpStatus.CREATED);
        }catch (Exception e){
            return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }

    }

    // Listar todos paises
    @GetMapping
    public ResponseEntity<List<Pais>> listarTodosPaises(){
        return new ResponseEntity<>(paisService.listarTodosPaises(), HttpStatus.OK);
    }

    // Listar todos pais e ordenar segundo uma das propriedades
    @GetMapping("/ordenar")
    public ResponseEntity<List<Pais>> listarPaisPorOrdem(
            @RequestParam String criterio,
            @RequestParam String ordem){
        return new ResponseEntity<>(paisService.listarPaisesPorOrdem(criterio, ordem), HttpStatus.OK);
    }

    // Modificar dados de um pais anteriormente criado
    @PutMapping("/{identificador}")
    public ResponseEntity<String> modificarPais(@PathVariable long identificador, @RequestBody Pais pais){
        try {
            paisService.modificarPais(identificador, pais);
            return new ResponseEntity<>("País actualizado com sucesso!", HttpStatus.OK);

        } catch (RuntimeException e){
            return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // Eliminar pais anteriormente criado
    @DeleteMapping("/{identificador}")
    public ResponseEntity<String> eleminarPais(@PathVariable long identificador){
        try {
            paisService.eliminarPais(identificador);
            return new ResponseEntity<>("Pais eliminado com sucesso", HttpStatus.OK);
        } catch (RuntimeException e){
            return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }

    }
}

