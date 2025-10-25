// Espera a página carregar antes de rodar o script
document.addEventListener("DOMContentLoaded", function() {

    // 1. Seleciona todos os slides
    const slides = document.querySelectorAll('.hero-slider .slide');
    
    // 2. Variável para saber qual slide está ativo
    let currentSlide = 0;
    
    // 3. Pega o número total de slides
    const slideCount = slides.length;

    // Função que troca os slides
    function showNextSlide() {
        // 1. Tira a classe 'active' do slide atual (esconde ele)
        slides[currentSlide].classList.remove('active');

        // 2. Avança para o próximo slide
        currentSlide = (currentSlide + 1) % slideCount;
        // (O '%' faz o contador voltar a 0 quando chega no fim)

        // 3. Adiciona a classe 'active' no novo slide (mostra ele)
        slides[currentSlide].classList.add('active');
    }

    // 4. "Seta um intervalo": Roda a função showNextSlide a cada 5000ms (5 segundos)
    setInterval(showNextSlide, 5000);
});