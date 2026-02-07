/**
 * main.js - Orquestrador do Projeto
 * Garante que o mapa e o gráfico iniciem em harmonia.
 */

// Aguarda todo o DOM e scripts carregarem para evitar erros de "undefined"
document.addEventListener('DOMContentLoaded', () => {
    console.log("🚀 Sistema RaroMapa Brasil iniciado.");

    // 1. Verifica se os dados existem
    if (typeof window.dadosProjeto !== 'undefined') {
        
        // 2. Inicializa o Gráfico com todos os estados (visão geral)
        // Certifique-se que o ID no HTML seja 'meuGraficoCanvas'
        if (typeof inicializarGrafico === 'function') {
            inicializarGrafico('meuGraficoCanvas', window.dadosProjeto.localidades);
        }

        // 3. O Mapa já se auto-inicializa no map.js, 
        // mas aqui poderíamos adicionar uma lógica de splash screen ou tutorial.
        
    } else {
        console.error("Erro crítico: O arquivo data.js não foi carregado corretamente.");
    }
});

/**
 * DICA DE PORTFÓLIO:
 * Como você está usando múltiplos arquivos JS, certifique-se de que no index.html
 * o main.js seja o ÚLTIMO script a ser chamado.
 */