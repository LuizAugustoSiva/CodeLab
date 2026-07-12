// Endereço base da API de Pokémon.
const urlPoke = 'https://pokeapi.co/api/v2/pokemon/';

// Cria uma lista vazia para guardar as promessas de busca.
const promessas = [];

// O loop apenas monta os pedidos de busca de 1 até 151.
for (let id = 1; id <= 151; id++) {
    // Adiciona o pedido de busca na nossa lista de promessas.
    promessas.push(fetch(urlPoke + id).then(res => res.json()));
}

// Espera TODOS os 151 Pokémons responderem para rodar o código abaixo.
Promise.all(promessas)
    .then(listaDePokemons => {
        // Pega a div da grade do HTML pelo ID.
        const caixaDaGrade = document.getElementById('grade');

        // Agora a lista já vem perfeitamente ordenada do 1 ao 151.
        listaDePokemons.forEach(pokemon => {
            // Cria uma tag <img> vazia na memória do navegador.
            const novaImagem = document.createElement('img');

            // Define a foto oficial do Pokémon vinda da API.
            novaImagem.src = pokemon.sprites.front_default;
            // Define o nome do Pokémon como texto alternativo.
            novaImagem.alt = pokemon.name;
            // Adiciona a classe CSS que você criou para estilizar.
            novaImagem.classList.add('char-thumb');

            // Insere o quadradinho criado dentro da sua div principal.
            caixaDaGrade.appendChild(novaImagem);
        });
    })
    .catch(erro => console.error("Erro ao ordenar a geração:", erro));