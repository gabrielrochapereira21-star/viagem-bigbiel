const caixaTexto = document.getElementById("caixa-texto");
const caixaBotoes = document.getElementById("caixa-botoes");
const barraProgresso = document.getElementById("barra-progresso");
const txtDistancia = document.getElementById("status-distancia");
const txtTempo = document.getElementById("status-tempo");
const imagemCenario = document.getElementById("imagem-cenario");

let kmAcumulados = 0;
let horasAcumuladas = 0;

const passos = [
    {
        id: 0,
        porcentagem: 10,
        imagem: "https://images.unsplash.com/photo-1560814304-4f05b62af116?w=800&h=452&fit=crop", // Vancouver
        texto: "Você está no Stanley Park em Vancouver, Canadá, olhando para o mar do Pacífico. Seu objetivo é chegar a Tóquio, no Japão. Como começará sua travessia?",
        alternativas: [
            { texto: "Fazer uma escala no Havaí para conhecer as praias de Honolulu (+4.300 km / +6h)", proximo: 1, km: 4300, horas: 6 },
            { texto: "Pegar uma rota ao norte fazendo escala em Anchorage, no Alasca (+2.300 km / +3.5h)", proximo: 2, km: 2300, horas: 3.5 }
        ]
    },
    {
        id: 1,
        porcentagem: 50,
        imagem: "https://images.unsplash.com/photo-1542259005453-dfa8f622225a?w=800&h=452&fit=crop", // Havaí
        texto: "Aloha! Você pousou em Honolulu, Havaí. O clima tropical é incrível, mas Tóquio ainda está distante do outro lado do oceano. Qual o próximo voo?",
        alternativas: [
            { texto: "Voo Direto: Seguir direto do Havaí para o Aeroporto de Narita (+6.200 km / +8.5h)", proximo: 3, km: 6200, horas: 8.5 },
            { texto: "Rota Alternativa: Fazer uma rápida parada técnica em Guam (+5.500 km / +7.5h)", proximo: 4, km: 550, horas: 7.5 }
        ]
    },
    {
        id: 2,
        porcentagem: 50,
        imagem: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&h=452&fit=crop", // Alasca
        texto: "Você chegou a Anchorage, no Alasca, cercado por montanhas congeladas e paisagens deslumbrantes. O trecho final cruzando o mar de Bering te aguarda:",
        alternativas: [
            { texto: "Voo Comercial Expresso para Tóquio (+5.500 km / +7.5h)", proximo: 5, km: 5500, horas: 7.5 },
            { texto: "Aventura de Navio de Carga transpacífico (+5.500 km / +120h)", proximo: 6, km: 5500, horas: 120 }
        ]
    },
    {
        id: 4,
        porcentagem: 80,
        imagem: "https://images.unsplash.com/photo-1516690561799-46d8f74f90f6?w=800&h=452&fit=crop", // Ilha Tropical (Guam)
        texto: "Você parou em Guam, uma belíssima ilha pacífica. Agora você está a apenas um passo de entrar no território japonês!",
        alternativas: [
            { texto: "Pegar o voo final matutino para Tóquio (+2.500 km / +3.5h)", proximo: 5, km: 2500, horas: 3.5 }
        ]
    },
    {
        id: 3,
        porcentagem: 100,
        imagem: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=452&fit=crop", // Tóquio Clássica
        texto: "VIAGEM CONCLUÍDA! Seu voo vindo do Havaí pousou perfeitamente. Você acabou de chegar ao cruzamento de Shibuya, em Tóquio! As luzes de neon marcam o sucesso da sua jornada.",
        alternativas: [{ texto: "Planejar Outra Rota (Reiniciar)", proximo: 0, km: 0, horas: 0 }]
    },
    {
        id: 5,
        porcentagem: 100,
        imagem: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&h=452&fit=crop", // Tóquio Templo/Torre
        texto: "VIAGEM CONCLUÍDA! O voo do norte foi rápido e preciso. Você desembarcou em Tóquio e correu para apreciar a vista deslumbrante da Tokyo Tower! Uma jornada inesquecível.",
        alternativas: [{ texto: "Planejar Outra Rota (Reiniciar)", proximo: 0, km: 0, horas: 0 }]
    },
    {
        id: 6,
        porcentagem: 100,
        imagem: "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?w=800&h=452&fit=crop", // Tóquio Skyline
        texto: "VIAGEM CONCLUÍDA! Foram muitos dias navegando pelo oceano gelado, mas ver a silhueta do Monte Fuji surgindo no horizonte compensou tudo. Você atracou no Porto de Tóquio!",
        alternativas: [{ texto: "Planejar Outra Rota (Reiniciar)", proximo: 0, km: 0, horas: 0 }]
    }
];

function mostraPasso(idPasso) {
    const passoAtual = passos.find(p => p.id === idPasso);
    
    if (idPasso === 0) {
        kmAcumulados = 0;
        horasAcumuladas = 0;
    }

    caixaTexto.textContent = passoAtual.texto;
    imagemCenario.src = passoAtual.imagem; 
    barraProgresso.style.width = `${passoAtual.porcentagem}%`;
    txtDistancia.textContent = kmAcumulados;
    txtTempo.textContent = horasAcumuladas.toFixed(1);

    caixaBotoes.innerHTML = "";

    passoAtual.alternativas.forEach(alternativa => {
        const botao = document.createElement("button");
        botao.textContent = alternativa.texto;
        botao.classList.add("btn-escolha");

        if (passoAtual.porcentagem === 100) {
            botao.setAttribute("data-tipo", "vitoria");
        }

        botao.addEventListener("click", () => {
            kmAcumulados += alternativa.km;
            horasAcumuladas += alternativa.horas;
            mostraPasso(alternativa.proximo);
        });

        caixaBotoes.appendChild(botao);
    });
}

mostraPasso(0);