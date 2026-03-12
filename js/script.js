document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const user = document.getElementById('user').value;
    const pass = document.getElementById('pass').value;

    console.log("Tentativa de login:", user);

    const button = document.querySelector('.btn-access');
    button.textContent = "Carregando...";
    button.style.opacity = "0.7";

    setTimeout(() => {
        alert(`Bem-vindo, ${user}! Login processado.`);
        button.textContent = "Acessar";
        button.style.opacity = "1";
    }, 1000);
});