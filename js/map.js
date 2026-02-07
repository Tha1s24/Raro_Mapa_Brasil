/**
 * map.js - Gerenciamento do mapa interativo com Leaflet.js
 */

// 1. Inicializa o mapa centralizado no Brasil
const map = L.map('map').setView([-14.235, -51.925], 4); 

// 2. Adiciona a camada visual do OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

/**
 * Renderiza os marcadores dos 27 estados e gerencia as interações
 */
function renderizarMarcadores(dados) {
    if (!dados || !dados.localidades) {
        console.error("Dados não encontrados para renderizar o mapa.");
        return;
    }

    dados.localidades.forEach(estado => {
        // Cria o marcador
        const marker = L.marker(estado.coordenadas).addTo(map);

        // Tooltip ao passar o mouse
        marker.bindTooltip(`<b>${estado.nome}</b><br>Clique para ver as 5 síndromes comuns`);

        // Evento de clique
        marker.on('click', () => {
            
            // A. Atualiza o gráfico para o modo "Visão Única"
            if (window.atualizarGrafico) {
                window.atualizarGrafico(estado.nome, estado.totalCasosEstimados);
            }

            // B. Atualiza a barra lateral com as 5 síndromes
            const containerApi = document.getElementById('conteudo-api');
            
            containerApi.innerHTML = `
                <div class="api-card-detalhe animated fadeIn">
                    <header style="border-bottom: 1px solid #eee; margin-bottom: 15px; padding-bottom: 10px;">
                        <h4>📍 ${estado.nome}</h4>
                        <p>Estimativa regional: <strong>${estado.totalCasosEstimados} casos</strong></p>
                    </header>

                    <button onclick="window.resetarGrafico()" class="btn-api" style="background: #95a5a6; margin-bottom: 15px;">
                        ⬅️ Ver Todos os Estados
                    </button>

                    <h5 style="font-size: 0.9rem; color: #483d8b;">Síndromes mais persistentes:</h5>
                    <ul class="lista-sindromes">
                        ${estado.sindromesComuns.map(s => `
                            <li>
                                <div class="sindrome-item">
                                    <div style="margin-bottom: 5px;"><strong>${s.nome}</strong></div>
                                    <button class="btn-api" style="padding: 6px 10px; font-size: 0.8rem;" 
                                            onclick="window.buscarDadosOrphanet('${s.nome}')">
                                        📖 Ver Resumo Wikipedia
                                    </button>
                                </div>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            `;

            // C. Feedback Visual: Zoom no estado
            map.flyTo(estado.coordenadas, 6, {
                animate: true,
                duration: 1.2
            });
        });
    });
}

// Inicializa os marcadores se os dados existirem
if (window.dadosProjeto) {
    renderizarMarcadores(window.dadosProjeto);
}