
// Injetando os dados do Perfil no Cabeçalho e na seção Sobre Mim
document.addEventListener("DOMContentLoaded", () => {
    
    // Injetando no Header
    const header = document.getElementById("cabecalho-perfil");
    header.innerHTML = `
        <h1>${perfilUsuario.nome}</h1>
        <p class="cargo">${perfilUsuario.cargo}</p>
    `;

    // Injetando a Bio
    const bioContainer = document.getElementById("bio-container");
    bioContainer.innerHTML = `<p>${perfilUsuario.bio}</p>`;

    // Injetando o Rodapé (Contato)
    const contatoContainer = document.getElementById("contato-container");
    contatoContainer.innerHTML = `
        <a href="${perfilUsuario.instagramLink}" target="_blank" rel="noopener noreferrer" class="btn-contato">
            Acompanhe no Instagram <strong>${perfilUsuario.instagramHandle}</strong>
        </a>
    `;

    // Injetando a lista de Projetos dinamicamente
    const listaProjetos = document.getElementById("lista-projetos");

    projetosVideos.forEach(projeto => {
        // elemento <article> para cada projeto
        const article = document.createElement("article");
        article.classList.add("cartao-projeto");

        //  article com a imagem (link) e os textos
        article.innerHTML = `
            <a href="${projeto.linkVideo}" target="_blank" rel="noopener noreferrer" class="link-video">
                <div class="capa-container">
                    <img src="${projeto.imagemCapa}" alt="Capa do projeto ${projeto.titulo}">
                    <div class="icone-play">▶</div>
                </div>
            </a>
            <div class="info-projeto">
                <h3>${projeto.titulo}</h3>
                <p>${projeto.descricao}</p>
            </div>
        `;
        
        // Adicionamos o cartão pronto dentro da nossa View
        listaProjetos.appendChild(article);
    });
});