// Modal
function abrirCriarNovoPaisModal(){
    document.getElementById('adcionarNovoPais').classList.add('active');
}

function fecharCriarNovoPaisModal(){
    document.getElementById('adcionarNovoPais').classList.remove('active');
    document.getElementById('AdcionarNovoPaisForm').reset();
}

function abrirOdenarPaisesModal(){
    document.getElementById('ordernarPaises').classList.add('active');
}


function fecharOrdenarPaisesModal(){
    document.getElementById('ordernarPaises').classList.remove('active');
    document.getElementById('ordenarPaisesForm').reset();
}

function fecharModalDesfocada(event){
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