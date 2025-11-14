async function buscarPersonagem() {
    let URL_API = 'https://rickandmortyapi.com/api/character.com/';
    let resposta =  await fetch(URL_API)
    let body = await resposta.json()
    let personagens = body.results

    for(let index = 0; index < personagens.length; index++) {
        let card = document.createElement("div")
        card.classList.add("card")
        let valores = ` 
            <img src="${personagens[index].image}">
            <h2>${personagens[index].name}}</h2>
            <p>${personagens[index].species}</p>
            <p>${personagens[index].status}</p> 
            `
        card.innerHTML = valores

        div.appendChild(card)
    }
}