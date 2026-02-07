/**
 * api.js - Consumo de dados via Wikipedia API
 * Busca resumos em português de forma estável e gratuita.
 */

async function buscarDadosWikipedia(nomeSindrome) {
    const container = document.getElementById('conteudo-api');
    
    // Feedback visual de carregamento
    container.innerHTML = `<p class="loading">Buscando informações sobre ${nomeSindrome}...</p>`;

    try {
        // Endpoint da Wikipedia para resumos (excerpts)
        // O parâmetro 'titles' recebe o nome da doença
        const url = `https://pt.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(nomeSindrome)}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Página não encontrada");
        }

        const data = await response.json();

        // Renderiza o resumo vindo da Wikipedia
        container.innerHTML = `
            <div class="api-card-detalhe animated fadeIn">
                <h4 style="color: #6a5acd;">${data.title}</h4>
                ${data.thumbnail ? `<img src="${data.thumbnail.source}" style="width:100%; border-radius:8px; margin: 10px 0;">` : ''}
                <p style="font-size: 0.9rem; margin: 10px 0;">${data.extract}</p>
                <a href="${data.content_urls.desktop.page}" target="_blank" class="btn-api" style="display:block; text-align:center; text-decoration:none;">
                   Ler artigo completo na Wikipedia
                </a>
                <small style="display:block; margin-top:10px; color:#999;">Fonte: Wikipedia Open Data</small>
            </div>
        `;

    } catch (error) {
        console.error("Erro Wikipedia:", error);
        container.innerHTML = `
            <div class="error-msg card">
                <p>Não encontramos um artigo específico para "<strong>${nomeSindrome}</strong>" na Wikipedia lusófona.</p>
                <button onclick="window.resetarGrafico()" class="btn-api">Voltar</button>
            </div>
        `;
    }
}

// Torna a função global
window.buscarDadosOrphanet = buscarDadosWikipedia; // Mantemos o nome para não precisar mudar o map.js