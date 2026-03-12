// Máscara simples para CPF (000.000.000-00)
const cpfInput = document.getElementById('cpf');

cpfInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, ""); // Remove tudo que não é número
    value = value.replace(/(\d{3})(\d)/, "$1.$2");
    value = value.replace(/(\d{3})(\d)/, "$1.$2");
    value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    e.target.value = value;
});

// Validação simples de envio
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Cadastro realizado com sucesso! Bem-vindo à Verde Viva.");
    // Redirecionar para a página de login
    window.location.href = "../index.html";
});