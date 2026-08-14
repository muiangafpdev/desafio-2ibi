import React, { useState, useEffect } from "react";

const API_BASE_URL = 'http://localhost:8080/api/paises';

export default function App(){
  const [paises, setPaises] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);
  const [editando, setEditando] = useState(false);

  // Estados de formulário
  const [dadosDoForm, setDadosDoForm] = useState({
    identificador: 0,
    nome: '',
    capital: '',
    regiao: '',
    subRegiao: '',
    area: ''
  });


  // Carregar dados da API
  const carregarPaises = async () => {
    setCarregando(true);
    setErro(null);
    try {
      const resposta = await fetch(
        API_BASE_URL
      );

      if(!resposta.ok) throw new Error('Falha ao buscar a lista de países.');
      const dados = await resposta.json();
      setPaises(dados);
    } catch(err){
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregarPaises();
  },[]);



const submeterOrdenarPaisesForm = async (evento) => {
  evento.preventDefault();

  const campos = Array.from(evento.target.elements);
  let criterio = '';
  let ordem = '';
  //console.log(campos)
  campos.forEach(campo => {
    if(campo.name === 'criterio'){
      criterio = campo.value;
    }
    if(campo.name === 'ordem'){
      ordem = campo.value
    }
  })
  
  //console.log(criterio)
  //console.log(ordem)

  setCarregando(true);
  setErro(null);
  try {
    const resposta = await fetch(
      `${API_BASE_URL}/ordenar?criterio=${criterio}&ordem=${ordem}`
    );
    const dados = await resposta.json();
    setPaises(dados);
    if(!resposta.ok) throw new Error('Falha ao buscar a lista de paises.');
  } catch(err){
    setErro(err.message);
  } finally {
    setCarregando(false);
  }

  fecharOrdenarPaisesModal();
}



  // Manipulação de Formulário
  const actulizarMudancasNoForm = (evento) => {
    const {name, value} = evento.target;
    setDadosDoForm({ ...dadosDoForm, [name]: value });
  };

  const submeterForm = async (evento) => {
    evento.preventDefault();
    const mensagem = {
      ...dadosDoForm,
      area: dadosDoForm.area ? parseFloat(dadosDoForm.area) : null
    };

    try {
      if(editando){
        // Actualizar dados do país
        const resposta = await fetch( `${API_BASE_URL}/${dadosDoForm.identificador}`, {
          method: 'PUT',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(mensagem)
        });
        fecharCriarNovoPaisModal();
        if(!resposta.ok) throw new Error('Erro ao actualizar país.');
      } else{
        console.log(mensagem)
        // Cirar novo país
        const resposta = await fetch(API_BASE_URL, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(mensagem)
        });
        fecharCriarNovoPaisModal();
        if(!resposta.ok) throw new Error('Erro ao salvar novo país.');
      }

      reiniciarForm();
      carregarPaises();
    } catch(err){
      alert(err.message);
    }
  }


  const editar = (pais) => {
    setEditando(true);
    setDadosDoForm({
      identificador: pais.identificador,
      nome: pais.nome || '',
      capital: pais.capital || '',
      regiao: pais.regiao || '',
      subRegiao: pais.subRegiao || '',
      area: pais.area || ''
    });
  };

  const reiniciarForm = () => {
    setDadosDoForm({ identificador: 0, nome: '', capital: '', regiao: '', subRegiao: '', area: ''});
    setEditando(false);
  }

  // Alternar Ordenação 
  const alternarOrdenacao = (campo, direccao) => {
    setCriterio(campo);
    setOrdem(direccao);
  }


  const eliminar = async (identificador) => {
    if(!window.confirm('Tem certeza que deseja remover este país?')) return;

    try {
      const resposta = await fetch(`${API_BASE_URL}/${identificador}`, {
        method: 'DELETE'
      });
      if(!resposta.ok) throw new Error('Erro ao remover o país.');
      carregarPaises();
    } catch(err){
      alert(err.message)
    }
  }


  /* Utils */
  // Modal
const abrirCriarNovoPaisModal = (edicao, pais) => {
    if(edicao){
      setEditando(true)
      editar(pais);
    } else {
      setEditando(false)
    }
    document.getElementById('adcionarNovoPais').classList.add('active');
}

const fecharCriarNovoPaisModal = () => {
    document.getElementById('adcionarNovoPais').classList.remove('active');
    document.getElementById('AdcionarNovoPaisForm').reset();
    reiniciarForm();
}

const abrirOdenarPaisesModal = () => {
    document.getElementById('ordernarPaises').classList.add('active');
}


const fecharOrdenarPaisesModal = () => {
    document.getElementById('ordernarPaises').classList.remove('active');
    document.getElementById('ordenarPaisesForm').reset();
    reiniciarForm();
}

const fecharModalDesfocada = (evento) => {
    if(event.target.classList.contains('modal-sombra')){
        fecharCriarNovoPaisModal();
    }
}


// Filtro de Pesquisa 
function filtrarPaises(){
    const input = document.getElementById('buscaInput');
    const filtro = input.value.toLowerCase();
    const tabela = document.getElementById('paisesTabela');
    const lista_de_trs = tabela.getElementsByTagName('tbody')[0].getElementsByTagName('tr');
    const semResultados = document.getElementById('semResultados');
    let temCorrespondentes = false;

    for(let i = 0; i < lista_de_trs.length; i++){
        const textoDaLinha = lista_de_trs[i].textContent.toLowerCase();
        if(textoDaLinha.includes(filtro)){
            lista_de_trs[i].style.display = "";
            temCorrespondentes = true;
        } else {
            lista_de_trs[i].style.display = "none";
        }

        semResultados.style.display = temCorrespondentes ? "none": "block";

    }

}
  
  return(
    <div className="container">
        <header>
        <div className="logo-container">
            <a href="" className="logo">
                <i className="bi bi-globe"></i>
                <span>Países</span>
            </a>
        </div>
        <div className="busca-form-container">
            <input type="text" id="buscaInput" className="busca-input" placeholder="Pesquisar por país, capital, região... " onKeyUp={filtrarPaises}/>
            <i className="bi bi-search busca-icon"></i>
        </div>
    </header>
    <main>
         <div className="accoes">
            {/*Botão adcionar*/}
            <button className="botao botao-adcionar-novo-pais" onClick={() => abrirCriarNovoPaisModal(false)}>
                <i className="bi bi-plus-circle"></i>
                Criar Novo País
            </button>
            {/* Botão ordenar*/}
            <button className="botao botao-ordernar-paises" onClick={() => abrirOdenarPaisesModal()}>
                <i className="bi bi-sort-down"></i>
                Ordenar Países
            </button>
        </div>

        <div className="lista-de-paises">
              <h3>Lista de Países</h3>
              {erro && <p>{erro}</p>}
              {carregando ? (<p> Carregando dados...</p>): (
              <div className="tabela-container">
                  <table id="paisesTabela">
                  <thead>
                      <tr>
                          <th>ID</th>
                          <th>País</th>
                          <th>Capital</th>
                          <th>Região</th>
                          <th>Sub-região</th>
                          <th style={{ textAlign: "right" }}>Área (km²)</th>
                          <th style={{ textAlign: "center", cursor: "default" }}>Acções</th>
                      </tr>
                  </thead>
                  <tbody id="tabelaCorpo">
                    {paises.length === 0 ? (
                      <tr>
                        <td colSpan="7" id="semResultados" className="sem-resultados">Nenhum registo encontrado.</td>
                      </tr>
                    ) : (
                      paises.map((pais) => (
                      <tr key={pais.identificador}>
                          <td data-label="ID">{pais.identificador}</td>
                          <td data-label="País">{pais.nome}</td>
                          <td data-label="Capital">{pais.capital}</td>
                          <td data-label="Região">{pais.regiao}</td>
                          <td data-label="Sub-região">{pais.subRegiao}</td>
                          <td data-label="Área (km²)" className="area-col">{pais.area}</td>
                          <td data-label="Acções" className="accoes-col">
                              <button className="botao botao-azul" onClick={() => abrirCriarNovoPaisModal(true, pais)}>
                                  <i className="bi bi-pencil"></i>
                                  Modificar
                              </button>
                              <button className="botao botao-vermelho" title="Apagar" onClick={() => eliminar(pais.identificador)}>
                                  <i className="bi bi-trash"></i>
                                  Apagar

                              </button>

                          </td>
                      </tr>
                      ))
                    )}
                  </tbody>

              </table>
              <div id="semResultados" className="sem-resultados">Nenhum registo encontrado.</div>
              </div>
              )}
        </div>


    </main>
      <footer>
        <p>Desafio resolvido por <span>Filipe Pinto Muianga</span> para 2iBi Software</p>
    </footer>


 {/* Modal de Criação de um Novo País */}
    <div className="modal-sombra" id="adcionarNovoPais" onClick={(evento) => fecharModalDesfocada(evento)}>
        <div className="modal">
          {/* Formulário de registo / edição */}
            <div className="modal-cabecalho">
                <h3>{editando? 'Editar País' : 'Adcionar Novo País'}</h3>
                <button className="modal-fechar" onClick={() => fecharCriarNovoPaisModal()}>&times;</button>
            </div>
            <form onSubmit={submeterForm} id="AdcionarNovoPaisForm" >
                <div className="modal-corpo">
                    <div className="form-grupo">
                        <label htmlFor="nome"> País *</label>
                        <input type="text" id="nome" name="nome" value={dadosDoForm.nome} onChange={actulizarMudancasNoForm} className="form-input" placeholder="Ex: Moçambique" required />
                    </div>
                    <div className="form-grupo">
                        <label htmlFor="capital">Capital *</label>
                        <input type="text" id="capital" name="capital" value={dadosDoForm.capital} onChange={actulizarMudancasNoForm} className="form-input" placeholder="Ex: Maputo" required />
                    </div>
                    <div className="form-grupo">
                        <label htmlFor="regiao">Região *</label>
                        <input type="text" id="regiao" name="regiao" value={dadosDoForm.regiao} onChange={actulizarMudancasNoForm} className="form-input" placeholder="Africa" />
                    </div>
                    <div className="form-grupo">
                        <label htmlFor="regiao">Sub-região *</label>
                        <input type="text" id="subRegiao" name="subRegiao" value={dadosDoForm.subRegiao} onChange={actulizarMudancasNoForm} className="form-input" placeholder="Africa Austral" />
                    </div>
                    <div className="form-grupo">
                        <label htmlFor="area">Área (km²) *</label>
                        <input type="number" name="area" value={dadosDoForm.area} onChange={actulizarMudancasNoForm} id="area" className="form-input" placeholder="801590" />
                    </div>
                </div>
                <div className="modal-rodape">
                    <button type="button" className="botao botao-cancelar" onClick={() => fecharCriarNovoPaisModal()}>Cancelar</button>
                    <button type="submit" className="botao botao-gravar">{editando? 'Actualizar' : 'Registar'}</button>
                </div>
            </form>
        
        </div>
        
    </div>

     {/* Modal de Ordenação Países */}
    <div className="modal-sombra" id="ordernarPaises" onClick={(evento) => fecharModalDesfocada(evento)}>
        <div className="modal">
            <div className="modal-cabecalho">
                <h3>Ordenar Países Por:</h3>
                <button className="modal-fechar" onClick={() => fecharOrdenarPaisesModal()}>&times;</button>
            </div>
            <form id="ordenarPaisesForm" onSubmit={submeterOrdenarPaisesForm}>
                <div className="modal-corpo">
                    <div className="form-grupo">
                        <label className="criterio-label">Critério:</label>
                        <select id="criterio" name="criterio" className="criterio form-input">
                            <option value="identificador">Identificador</option>
                            <option value="nome">País</option>
                            <option value="capital">Capital</option>
                            <option value="regiao">Região</option>
                            <option value="subRegiao">Sub-Regiao</option>
                            <option value="area">Área (km²)</option>
                        </select>
                    </div>
                    <div className="form-grupo">
                        <label className="ordem-label">Ordem:</label>
                        <select id="ordem" name="ordem" className="ordem form-input">
                            <option value="asc">Crescente</option>
                            <option value="desc">Decrescente</option>
                        </select>
                    </div>
                </div>
                <div className="modal-rodape">
                    <button type="button" className="botao botao-cancelar" onClick={() => fecharOrdenarPaisesModal()}>Cancelar</button>
                    <button type="submit" className="botao botao-gravar">Ordenar Países</button>
                </div>
            </form>
        </div>      
    </div>
    </div>
  );

 

}
