const urlHP = 'https://hp-api.onrender.com/api/characters';

fetch(urlHP)
    .then(res => res.json())
    .then(personagens => {
        const caixaDaGrade = document.getElementById('grade');
        const personagensComFoto = personagens.filter(p => p.image !== "");

        personagensComFoto.forEach(personagem => {
            const novaImagem = document.createElement('img');
            novaImagem.src = personagem.image;
            novaImagem.alt = personagem.name;
            novaImagem.classList.add('char-thumb');

            novaImagem.addEventListener('click', () => {
                const blocoImagens = document.getElementById('bloco-imagens');
                const logoCasa = document.getElementById('logo-casa');
                const nomeGrande = document.getElementById('nome-selecionado');
                const listaAtributos = document.getElementById('atributos-selecionados');

                // Tenta buscar a foto grande na tela.
                let fotoGrande = document.getElementById('foto-selecionada');

                // Se ela NÃO existir (primeiro clique), o JS cria ela dinamicamente.
                if (!fotoGrande) {
                    fotoGrande = document.createElement('img');
                    fotoGrande.id = 'foto-selecionada';
                    // Insere a foto antes do brasão para ela ficar na esquerda (marcação amarela).
                    blocoImagens.insertBefore(fotoGrande, logoCasa);
                }

                // Atualiza o nome e o link da imagem real do personagem.
                nomeGrande.innerText = personagem.name.toUpperCase();
                fotoGrande.src = personagem.image;

                // LÓGICA DO BRASÃO.
                if (personagem.house) {
                    const nomeCasaMinusculo = personagem.house.toLowerCase();
                    logoCasa.src = `fotos/${nomeCasaMinusculo}.png`;
                } else {
                    logoCasa.src = 'fotos/default-casa.png';
                }

                listaAtributos.innerHTML = "";

                // 1. Informação se é Bruxo.
                const liWizard = document.createElement('li');
                liWizard.innerHTML = `<strong>BRUXO:</strong> ${personagem.wizard ? 'Sim' : 'Não'}`;
                listaAtributos.appendChild(liWizard);

                // 2. Ascendência.
                const liAncestry = document.createElement('li');
                liAncestry.innerHTML = `<strong>ASCENDÊNCIA:</strong> ${personagem.ancestry || 'Não informada'}`;
                listaAtributos.appendChild(liAncestry);

                // 3. Casa de Hogwarts.
                const liHouse = document.createElement('li');
                liHouse.innerHTML = `<strong>CASA:</strong> ${personagem.house || 'Nenhuma'}`;
                listaAtributos.appendChild(liHouse);

                // 4. Forma do Patrono.
                const liPatronus = document.createElement('li');
                liPatronus.innerHTML = `<strong>PATRONO:</strong> ${personagem.patronus || 'Não possui'}`;
                listaAtributos.appendChild(liPatronus);

                // 5. Status de Vida.
                const liAlive = document.createElement('li');
                liAlive.innerHTML = `<strong>STATUS:</strong> ${personagem.alive ? 'Vivo' : 'Morto'}`;
                listaAtributos.appendChild(liAlive);
            });

            caixaDaGrade.appendChild(novaImagem);
        });
    })
    .catch(erro => console.error("Erro ao carregar os bruxos:", erro));