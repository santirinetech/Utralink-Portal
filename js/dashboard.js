document.addEventListener("DOMContentLoaded", () => {
    const themeToggleBtn = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const htmlElement = document.documentElement;

    if (themeToggleBtn && themeIcon) {
        // Obter tema salvo no localStorage ou usar 'dark' como padrão
        const savedTheme = localStorage.getItem("ultralinkTheme") || "dark";
        
        // Aplicar o tema inicial
        htmlElement.setAttribute("data-theme", savedTheme);
        updateIcon(savedTheme);

        themeToggleBtn.addEventListener("click", () => {
            const currentTheme = htmlElement.getAttribute("data-theme");
            const newTheme = currentTheme === "dark" ? "light" : "dark";
            
            // Aplicar o novo tema e salvar
            htmlElement.setAttribute("data-theme", newTheme);
            localStorage.setItem("ultralinkTheme", newTheme);
            updateIcon(newTheme);
        });
    }

    function updateIcon(theme) {
        if (theme === "dark") {
            themeIcon.classList.replace("ph-moon", "ph-sun");
        } else {
            themeIcon.classList.replace("ph-sun", "ph-moon");
        }
    }

    // Funcionalidade de Logout
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            // Pode adicionar lógica de limpar tokens reais aqui no futuro
            // sessionStorage.removeItem('token');
            // Redireciona de volta para a tela de login independente
            window.location.href = "login.html";
        });
    }
});
