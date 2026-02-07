/**
 * data.js - Fonte de dados local para o Mapa e Gráficos.
 * Este ficheiro mapeia os estados brasileiros às síndromes e seus ORPHAcodes.
 */

const dadosProjeto = {
    localidades: [
        { id: "AC", nome: "Acre", coordenadas: [-9.9749, -67.8143], totalCasosEstimados: 120, sindromesComuns: [{nome:"Fibrose Cística"}, {nome:"Síndrome de Rett"}, {nome:"Doença de Huntington"}, {nome:"Síndrome de Prader-Willi"}, {nome:"Esclerose Lateral Amiotrófica"}] },
        { id: "AL", nome: "Alagoas", coordenadas: [-9.6658, -35.7350], totalCasosEstimados: 310, sindromesComuns: [{nome:"Anemia Falciforme"}, {nome:"Fibrose Cística"}, {nome:"Síndrome de Angelman"}, {nome:"Mucopolissacaridose"}, {nome:"Epidermólise Bolhosa"}] },
        { id: "AP", nome: "Amapá", coordenadas: [0.0340, -51.0694], totalCasosEstimados: 95, sindromesComuns: [{nome:"Fibrose Cística"}, {nome:"Doença de Gaucher"}, {nome:"Síndrome de Turner"}, {nome:"Atrofia Muscular Espinhal"}, {nome:"Osteogênese Imperfeita"}] },
        { id: "AM", nome: "Amazonas", coordenadas: [-3.1190, -60.0217], totalCasosEstimados: 420, sindromesComuns: [{nome:"Fibrose Cística"}, {nome:"Anemia Falciforme"}, {nome:"Síndrome de Williams"}, {nome:"Doença de Fabry"}, {nome:"Síndrome de Patau"}] },
        { id: "BA", nome: "Bahia", coordenadas: [-12.9714, -38.5014], totalCasosEstimados: 980, sindromesComuns: [{nome:"Anemia Falciforme"}, {nome:"Doença de Machado-Joseph"}, {nome:"Fibrose Cística"}, {nome:"Síndrome de Rett"}, {nome:"Atrofia Muscular Espinhal"}] },
        { id: "CE", nome: "Ceará", coordenadas: [-3.7172, -38.5433], totalCasosEstimados: 650, sindromesComuns: [{nome:"Síndrome de Prader-Willi"}, {nome:"Anemia Falciforme"}, {nome:"Fibrose Cística"}, {nome:"Síndrome de Noonan"}, {nome:"Doença de Gaucher"}] },
        { id: "DF", nome: "Distrito Federal", coordenadas: [-15.7942, -47.8822], totalCasosEstimados: 440, sindromesComuns: [{nome:"Síndrome de Rett"}, {nome:"Fibrose Cística"}, {nome:"Doença de Huntington"}, {nome:"Fenilcetonúria"}, {nome:"Esclerose Tuberosa"}] },
        { id: "ES", nome: "Espírito Santo", coordenadas: [-20.3155, -40.3128], totalCasosEstimados: 380, sindromesComuns: [{nome:"Doença de Huntington"}, {nome:"Anemia Falciforme"}, {nome:"Fibrose Cística"}, {nome:"Síndrome de Williams"}, {nome:"Mucopolissacaridose"}] },
        { id: "GO", nome: "Goiás", coordenadas: [-16.6869, -49.2648], totalCasosEstimados: 520, sindromesComuns: [{nome:"Fibrose Cística"}, {nome:"Atrofia Muscular Espinhal"}, {nome:"Síndrome de Prader-Willi"}, {nome:"Doença de Huntington"}, {nome:"Síndrome de Angelman"}] },
        { id: "MA", nome: "Maranhão", coordenadas: [-2.5307, -44.3068], totalCasosEstimados: 480, sindromesComuns: [{nome:"Anemia Falciforme"}, {nome:"Fibrose Cística"}, {nome:"Síndrome de Rett"}, {nome:"Doença de Gaucher"}, {nome:"Síndrome de Turner"}] },
        { id: "MT", nome: "Mato Grosso", coordenadas: [-15.6010, -56.0974], totalCasosEstimados: 330, sindromesComuns: [{nome:"Fibrose Cística"}, {nome:"Anemia Falciforme"}, {nome:"Doença de Huntington"}, {nome:"Osteogênese Imperfeita"}, {nome:"Síndrome de Williams"}] },
        { id: "MS", nome: "Mato Grosso do Sul", coordenadas: [-20.4697, -54.6201], totalCasosEstimados: 310, sindromesComuns: [{nome:"Doença de Huntington"}, {nome:"Fibrose Cística"}, {nome:"Atrofia Muscular Espinhal"}, {nome:"Anemia Falciforme"}, {nome:"Síndrome de Turner"}] },
        { id: "MG", nome: "Minas Gerais", coordenadas: [-19.9167, -43.9345], totalCasosEstimados: 1540, sindromesComuns: [{nome:"Fibrose Cística"}, {nome:"Doença de Huntington"}, {nome:"Anemia Falciforme"}, {nome:"Síndrome de Rett"}, {nome:"Esclerose Lateral Amiotrófica"}] },
        { id: "PA", nome: "Pará", coordenadas: [-1.4550, -48.4902], totalCasosEstimados: 690, sindromesComuns: [{nome:"Anemia Falciforme"}, {nome:"Fibrose Cística"}, {nome:"Síndrome de Prader-Willi"}, {nome:"Doença de Gaucher"}, {nome:"Mucopolissacaridose"}] },
        { id: "PB", nome: "Paraíba", coordenadas: [-7.1195, -34.8450], totalCasosEstimados: 390, sindromesComuns: [{nome:"Síndrome de Prader-Willi"}, {nome:"Anemia Falciforme"}, {nome:"Fibrose Cística"}, {nome:"Atrofia Muscular Espinhal"}, {nome:"Epidermólise Bolhosa"}] },
        { id: "PR", nome: "Paraná", coordenadas: [-25.4284, -49.2733], totalCasosEstimados: 1100, sindromesComuns: [{nome:"Doença de Huntington"}, {nome:"Fibrose Cística"}, {nome:"Síndrome de Rett"}, {nome:"Fenilcetonúria"}, {nome:"Osteogênese Imperfeita"}] },
        { id: "PE", nome: "Pernambuco", coordenadas: [-8.0578, -34.8778], totalCasosEstimados: 880, sindromesComuns: [{nome:"Anemia Falciforme"}, {nome:"Fibrose Cística"}, {nome:"Síndrome de Williams"}, {nome:"Doença de Machado-Joseph"}, {nome:"Síndrome de Noonan"}] },
        { id: "PI", nome: "Piauí", coordenadas: [-5.0920, -42.8034], totalCasosEstimados: 270, sindromesComuns: [{nome:"Anemia Falciforme"}, {nome:"Fibrose Cística"}, {nome:"Síndrome de Angelman"}, {nome:"Doença de Huntington"}, {nome:"Síndrome de Turner"}] },
        { id: "RJ", nome: "Rio de Janeiro", coordenadas: [-22.9068, -43.1729], totalCasosEstimados: 1420, sindromesComuns: [{nome:"Doença de Huntington"}, {nome:"Anemia Falciforme"}, {nome:"Fibrose Cística"}, {nome:"Síndrome de Rett"}, {nome:"Doença de Gaucher"}] },
        { id: "RN", nome: "Rio Grande do Norte", coordenadas: [-5.7945, -35.2110], totalCasosEstimados: 340, sindromesComuns: [{nome:"Síndrome de Prader-Willi"}, {nome:"Anemia Falciforme"}, {nome:"Doença de Huntington"}, {nome:"Atrofia Muscular Espinhal"}, {nome:"Fibrose Cística"}] },
        { id: "RS", nome: "Rio Grande do Sul", coordenadas: [-30.0346, -51.2177], totalCasosEstimados: 1180, sindromesComuns: [{nome:"Doença de Huntington"}, {nome:"Fibrose Cística"}, {nome:"Doença de Machado-Joseph"}, {nome:"Síndrome de Rett"}, {nome:"Mucopolissacaridose"}] },
        { id: "RO", nome: "Rondônia", coordenadas: [-8.7612, -63.9039], totalCasosEstimados: 190, sindromesComuns: [{nome:"Fibrose Cística"}, {nome:"Anemia Falciforme"}, {nome:"Síndrome de Turner"}, {nome:"Doença de Fabry"}, {nome:"Osteogênese Imperfeita"}] },
        { id: "RR", nome: "Roraima", coordenadas: [2.8235, -60.6758], totalCasosEstimados: 85, sindromesComuns: [{nome:"Fibrose Cística"}, {nome:"Anemia Falciforme"}, {nome:"Síndrome de Prader-Willi"}, {nome:"Doença de Gaucher"}, {nome:"Síndrome de Williams"}] },
        { id: "SC", nome: "Santa Catarina", coordenadas: [-27.5949, -48.5482], totalCasosEstimados: 780, sindromesComuns: [{nome:"Fibrose Cística"}, {nome:"Doença de Huntington"}, {nome:"Atrofia Muscular Espinhal"}, {nome:"Síndrome de Rett"}, {nome:"Fenilcetonúria"}] },
        { id: "SP", nome: "São Paulo", coordenadas: [-23.5505, -46.6333], totalCasosEstimados: 2500, sindromesComuns: [{nome:"Fibrose Cística"}, {nome:"Doença de Huntington"}, {nome:"Anemia Falciforme"}, {nome:"Atrofia Muscular Espinhal"}, {nome:"Síndrome de Rett"}] },
        { id: "SE", nome: "Sergipe", coordenadas: [-10.9472, -37.0731], totalCasosEstimados: 220, sindromesComuns: [{nome:"Anemia Falciforme"}, {nome:"Fibrose Cística"}, {nome:"Síndrome de Angelman"}, {nome:"Síndrome de Williams"}, {nome:"Doença de Gaucher"}] },
        { id: "TO", nome: "Tocantins", coordenadas: [-10.2491, -48.3243], totalCasosEstimados: 180, sindromesComuns: [{nome:"Fibrose Cística"}, {nome:"Anemia Falciforme"}, {nome:"Síndrome de Prader-Willi"}, {nome:"Doença de Huntington"}, {nome:"Atrofia Muscular Espinhal"}] }
    ]
};

window.dadosProjeto = dadosProjeto;

// Deixamos o objeto disponível globalmente para os outros scripts
window.dadosProjeto = dadosProjeto;