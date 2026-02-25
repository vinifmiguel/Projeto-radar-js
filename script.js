//Capturando os elementos!
const botao = document.querySelector('#btnVerificar');
const res = document.querySelector('#resultado');

botao.addEventListener("click", () => {
    const inputVel = document.querySelector('#vel');
    const velocidade = Number(inputVel.value);
    const limite = 80; //Limite da via!

    //Limpando classes anteriores.
    res.className = '';

    if (velocidade <= limite) {
        res.textContent = `Velocidade: ${velocidade}Km/h. Dentro do limite. Boa viagem!`;
        res.classList.add('ok');
    } else if (velocidade > limite && velocidade <= limite * 1.2) {
        res.innerHTML = `Infração Média! <br> Velocidade: ${velocidade}Km/h. Multa de R$130,16. `;
        res.classList.add('multaMedia');
    } else {
        res.innerHTML = `INFRAÇÃO GRAVE! <br> Velocidade: ${velocidade}Km/h. Multa de R$195,23 + Pontos na CNH.`;
        res.classList.add('multaGrave');
    }
});