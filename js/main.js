import { filmes } from "./filmesData.js";
import { salvarLocalStorage } from "./utils.js";

if (!localStorage.getItem("filmes")) {
    localStorage.setItem("filmes", JSON.stringify(filmes));
}



const table = document.getElementById("table-main")


function renderizarPagina(tipo){
    table.innerHTML = `<tr>
                    <th>Posição</th>
                    <th>Titulo</th>
                    <th>Genero</th>
                    <th>Ano</th>
                    <th>Duração</th>
                </tr>`
    let dadosTable = JSON.parse(localStorage.getItem("filmes")) || []

    
    dadosTable.forEach((fi, index) => {
        if(tipo === "todos" || fi.titulo.toLowerCase().includes(tipo.toLowerCase())){
            const tr = document.createElement("tr")
            tr.innerHTML = `
                <td>${index+1}</td>
                <td>${fi.titulo}</td>
                <td>${fi.genero}</td>
                <td>${fi.ano}</td>
                <td>${fi.duracao}</td>
               <td><button data-id="${fi.id}" class="btnRemover">Remover</button></td>
            `
            table.appendChild(tr)
        }
    });


    if(table.children.length === 1){
        table.innerHTML = `
        <tr>
            <td colspan="6">Nenhum filme encontrado</td>
        </tr>
        `
    }




}

renderizarPagina("todos")






table.addEventListener("click", (event)=>{
    let dadosTable = JSON.parse(localStorage.getItem("filmes")) || [];
    const btnRemover = event.target.closest(".btnRemover");

    if(!btnRemover) return;

    const id = btnRemover.dataset.id

    const index = dadosTable.findIndex(f => f.id === id)
    if(index === -1) return;
    dadosTable.splice(index, 1);


    salvarLocalStorage("filmes", dadosTable);

    renderizarPagina("todos")
    
})






const inputBusca = document.getElementById("input-busca")


inputBusca.addEventListener("input", ()=>{
    const valor = inputBusca.value;

    renderizarPagina(valor)

})












/*adc item*/
const modalBack = document.getElementById("modal-back");

const btnAdc = document.getElementById("btnAdc");

btnAdc.addEventListener("click", ()=>{
    modalBack.style.display = "flex";

})



const inputAdc = document.getElementById("input-adc-titulo");

const inputAdcGenero = document.getElementById("input-adc-genero");

const inputData = document.getElementById("input-data");

const inputDuracao = document.getElementById("input-duracao");

const btnAdcFilme = document.getElementById("btnAdcFilme");

const fecharModal = document.getElementById("fechar-modal");


btnAdcFilme.addEventListener("click", ()=>{
    let dadosTable = JSON.parse(localStorage.getItem("filmes")) || [];
    const titulo = inputAdc.value;
    const genero = inputAdcGenero.value;
    const dataa = inputData.value;
    const duracao = inputDuracao.value;
    const id = crypto.randomUUID();
    
    const filme = {
        id: id,
        titulo: titulo,
        genero: genero,
        ano: dataa,
        duracao: duracao
    }

    dadosTable.push(filme)


    salvarLocalStorage("filmes", dadosTable);
    renderizarPagina("todos")
    console.log(dadosTable);
    
})


fecharModal.addEventListener("click", ()=>{

    modalBack.style.display = "none";
})


