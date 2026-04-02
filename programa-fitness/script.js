// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Animação da barra de progresso (similar ao style dinâmico de 3.44% do código original)
    const progressBar = document.querySelector('.progress-bar-fill');
    if (progressBar) {
        // Inicia com 0
        progressBar.style.width = '0%';
        
        // Timeout para dar efeito de carregamento ao abrir a página
        setTimeout(() => {
            progressBar.style.width = '3.44%';
        }, 300);
    }
    
    // Redirecionamento ao clicar no botão
    const btn = document.getElementById('continue-btn');
    if (btn) {
        btn.addEventListener('click', function(e) {
            // Efeito visual rápido de loading
            const originalText = this.innerHTML;
            this.innerHTML = 'Carregando...';
            this.style.opacity = '0.9';
            
            setTimeout(() => {
                // REDIRECIONE O USUÁRIO AQUI:
                // Substitua o "# " abaixo pelo Link do seu Checkout (Ex: https://pay.hotmart.com/...)
                window.location.href = "#"; 
                
                // Restaura o botão caso o usuário volte à página
                this.innerHTML = originalText;
                this.style.opacity = '1';
            }, 500); // 500ms de animação de carregamento antes de enviar para o link
        });
    }
});
