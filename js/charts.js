/**
 * charts.js - Gerenciamento de visualização de dados
 */

let meuGrafico = null; // Variável global para controlar a instância

/**
 * Função principal para criar o gráfico
 */
function inicializarGrafico(canvasId, listaLocalidades, titulo = "Panorama Geral: Brasil") {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    // Se já existir um gráfico ativo, nós o destruímos completamente
    if (meuGrafico !== null) {
        meuGrafico.destroy();
    }

    const labels = listaLocalidades.map(loc => loc.nome);
    const valores = listaLocalidades.map(loc => loc.totalCasosEstimados);
    
    // Define se é visão geral (várias barras) ou única (uma barra)
    const isSingle = listaLocalidades.length === 1;

    meuGrafico = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Casos Estimados',
                data: valores,
                backgroundColor: isSingle ? '#ff9f43' : 'rgba(106, 90, 205, 0.7)',
                borderColor: isSingle ? '#ff9f43' : 'rgba(106, 90, 205, 1)',
                borderWidth: 1,
                borderRadius: 5
            }]
        },
        options: {
            indexAxis: isSingle ? 'x' : 'y', // Horizontal para lista, Vertical para um estado
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                title: { 
                    display: true, 
                    text: titulo,
                    font: { size: 16 }
                }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

/**
 * Função chamada pelo map.js ao clicar em um estado
 */
function atualizarGrafico(nomeEstado, valorCaso) {
    // Criamos um array temporário com apenas UM objeto para forçar a visão única
    const dadoUnico = [{
        nome: nomeEstado,
        totalCasosEstimados: valorCaso
    }];

    // Chamamos a inicialização passando apenas esse estado
    inicializarGrafico('meuGraficoCanvas', dadoUnico, `Dados Focados: ${nomeEstado}`);
}

/**
 * Função para voltar ao estado inicial (27 estados)
 */
function resetarGrafico() {
    if (window.dadosProjeto) {
        inicializarGrafico('meuGraficoCanvas', window.dadosProjeto.localidades);
    }
}

// Exporta para o escopo global
window.inicializarGrafico = inicializarGrafico;
window.atualizarGrafico = atualizarGrafico;
window.resetarGrafico = resetarGrafico;