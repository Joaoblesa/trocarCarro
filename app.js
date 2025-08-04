const botaoTrocarCarro = document.getElementById('trocar-carro');
const divCarro = document.getElementById('carro-display');

botaoTrocarCarro.addEventListener('click', trocarCarro);

function trocarCarro() {
    const carroDigitado = document.getElementById('carro-input').value.toLowerCase();

    const imagens = {
        "evoque": './img.carros/Evoque.webp',
        "sonata cinza": './img.carros/sonataCinza.jpg',
        "sonata branco": './img.carros/sonataBranco.jpg',
        "sonata preto": './img.carros/sonataPreto.jpg',
        "sonata vermelho": './img.carros/sonataVermelho.jpg',
    };

    if (imagens[carroDigitado]) {
        divCarro.style.backgroundImage = `url('${imagens[carroDigitado]}')`;
    } else {
        divCarro.style.backgroundImage = 'none';
    }
}