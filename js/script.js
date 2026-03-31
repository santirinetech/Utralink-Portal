// Inicialização dos eventos do DOM
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Funcionalidade de Visualização de Senha
    const togglePasswordBtn = document.getElementById("togglePasswordBtn");
    const passwordInput = document.getElementById("password");
    const togglePasswordIcon = document.getElementById("togglePasswordIcon");
  
    if (togglePasswordBtn && passwordInput && togglePasswordIcon) {
        togglePasswordBtn.addEventListener("click", () => {
            const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
            passwordInput.setAttribute("type", type);
            
            if (type === "text") {
                togglePasswordIcon.classList.replace("ph-eye", "ph-eye-slash");
                togglePasswordBtn.style.color = "var(--brand-cyan)";
            } else {
                togglePasswordIcon.classList.replace("ph-eye-slash", "ph-eye");
                togglePasswordBtn.style.color = "var(--text-secondary)";
            }
        });
    }

    // 2. Funcionalidade do Modal de Informar Pagamento
    const openPaymentModalBtn = document.getElementById("openPaymentModal");
    const closePaymentModalBtn = document.getElementById("closePaymentModal");
    const paymentModal = document.getElementById("paymentModal");
    const trustAccessBtn = document.getElementById("trustAccessBtn");

    if (openPaymentModalBtn && paymentModal) {
        // Abrir Modal
        openPaymentModalBtn.addEventListener("click", () => {
            paymentModal.classList.add("active");
            document.body.style.overflow = "hidden"; // previne scroll
        });

        // Fechar Modal pelo Botão X
        if (closePaymentModalBtn) {
            closePaymentModalBtn.addEventListener("click", closeModal);
        }

        // Fechar Modal clicando fora dele
        paymentModal.addEventListener("click", (e) => {
            if (e.target === paymentModal) {
                closeModal();
            }
        });
        
        // Simular botão de liberação provisória
        if(trustAccessBtn) {
             trustAccessBtn.addEventListener("click", () => {
                 trustAccessBtn.innerHTML = '<i class="ph ph-spinner-gap" style="animation: spin 1s linear infinite;"></i> Liberando...';
                 trustAccessBtn.style.opacity = '0.8';
                 trustAccessBtn.disabled = true;
                 
                 setTimeout(() => {
                     // Ao invés de usar alert() (que é bloqueado por navegadores mini do celular), mostraremos a mensagem na tela:
                     const modalContent = document.querySelector('.modal-content');
                     modalContent.innerHTML = `
                         <div style="text-align: center; padding: 1rem;">
                            <i class="ph-fill ph-check-circle" style="font-size: 4rem; color: var(--brand-green); margin-bottom: 1rem;"></i>
                            <h3 style="margin-bottom: 0.5rem;">Pronto!</h3>
                            <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">Sua internet de confiança foi liberada por 48h. A conexão voltará em instantes.</p>
                            <button class="btn btn-primary" onclick="window.location.reload()">Entendido</button>
                         </div>
                     `;
                 }, 1500);
             });
        }
    }

    function closeModal() {
        if(paymentModal) {
            paymentModal.classList.remove("active");
            document.body.style.overflow = ""; // Retorna para o CSS padrão, removendo os scrollbars indesejados
        }
    }

    // 3. Interceptar Form do Login para a nova Central do Cliente
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Impede recarregamento e envio padrão

            const btn = loginForm.querySelector("button[type='submit']");
            const originalText = btn.innerHTML;
            
            // Simula loading visual
            btn.innerHTML = '<i class="ph ph-spinner-gap" style="animation: spin 1s linear infinite;"></i> Acessando...';
            btn.style.opacity = "0.8";
            btn.disabled = true;

            // Redireciona para o dashboard após pequeno delay artificial
            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 800);
        });
    }

});

// Estilo de spin embutido via JS ou adicione no CSS depois
const style = document.createElement('style');
style.innerHTML = `
  @keyframes spin { 100% { transform: rotate(360deg); } }
`;
document.head.appendChild(style);
