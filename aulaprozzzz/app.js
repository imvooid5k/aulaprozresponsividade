let frases = [];

    function diaUtil(data) {
        const dia = data.getDay();
        return dia >= 1 && dia <= 5;
    }

function trocar() {
    const agora = new Date();
    const hora = agora.getHours();
    const minutos = agora.getMinutes().toString().padStart(2, "0");
    const segundos = agora.getSeconds().toString().padStart(2, "0");

    const opcoes = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dataFormatada = agora.toLocaleDateString("pt-BR", opcoes);

    const mensagemElemento = document.getElementById("mensagem");
    const utilElemento = document.getElementById("util");
    const fraseElemento = document.getElementById("frases");

    const meuButton = document.getElementById("button");

    if(meuButton) {
        meuButton.remove();
    }

    let cor;
    let mensagem;

    if(hora >= 6 && hora < 12) {
        cor = "url(foto.jpg)";
        mensagem = "Bom dia!!!!!!!!!"
        frases = [
            "Colocar alguma frase aqui",
            "Tem que colocar alguma frase aqui",
            "Necessita de frase aqui"
        ]
    } else if (hora >= 12 && hora < 18) {
        cor = "url(foto.jpg)";
        mensagem = "Boa tarde!!!!!!!"
        frases = [
            "Mais frases",
            "Frasesss",
            "Algumas frasesa aquiii"
        ]
    } else if (hora >= 18 && hora < 24) {
        cor = "url(foto.jpg)";
        mensagem = "Boa noitee!!!!"
        frases = [
            "Frases de boa noite",
            "Boa noite aquiii",
            "Vamos colocar frases aqui de boa noite!"
        ]
    } else {
        cor = "url(foto.jpg)";
        mensagem = "Hora de descansar!";
        frases = [];
    }

    document.body.style.backgroundImage = cor;

    mensagemElemento.innerHTML = `<br>${mensagem}<br> Agora são ${hora}:${minutos}:${segundos}<br>${dataFormatada}`;
    setInterval(mensagemElemento, 1000);

    if(diaUtil(agora)) {
        utilElemento.innerHTML = "Hoje é dia util, bora trabalhar!!!";
    } else {
        utilElemento.innerHTML = "Hoje é fim de semana, bora descansar!!!";
    }

    trocarFrases();
}

function trocarFrases() {
    if (frases.length > 0) {
        const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
        document.getElementById("frases").innerHTML = fraseAleatoria;
    }
}

setInterval(trocarFrases, 5000);
setInterval(trocar, 1000)