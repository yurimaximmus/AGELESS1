const btnCadastrar = document.getElementById('btn-cadastrar');
const btnVoltar = document.getElementById('btn-voltar');
const messageDiv = document.getElementById('message');

function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';

    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

btnCadastrar.addEventListener('click', async () => {
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value.trim();
    const confirmar = document.getElementById('confirmar_senha').value.trim();

    if (!nome || !email || !senha) {
        showMessage("Todos os campos são obrigatórios!", "error");
        return;
    }

    if (senha !== confirmar) {
        showMessage("As senhas não coincidem!", "error");
        return;
    }

    if (senha.length < 6) {
        showMessage("A senha deve ter pelo menos 6 caracteres!", "error");
        return;
    }

    btnCadastrar.disabled = true;
    btnCadastrar.textContent = "Cadastrando...";

    try {
        // Substitua esta parte pela sua API real quando tiver backend
        const response = await simularCadastro({ nome, email, senha });

        if (response.success) {
            showMessage("Cadastro realizado com sucesso!", "success");
            setTimeout(() => {
                voltarParaLogin();
            }, 1500);
        } else {
            showMessage(response.message || "Erro ao cadastrar", "error");
        }
    } catch (error) {
        if (error.message.includes("duplicate") || error.message.includes("Duplicate")) {
            showMessage("Este e-mail já está cadastrado!", "error");
        } else {
            showMessage("Erro ao cadastrar usuário. Tente novamente.", "error");
        }
    } finally {
        btnCadastrar.disabled = false;
        btnCadastrar.textContent = "Cadastrar";
    }
});

// Simulação de cadastro (substitua por fetch quando tiver API)
function simularCadastro(dados) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (dados.email === "teste@exemplo.com") {
                reject(new Error("duplicate"));
            } else {
                resolve({ success: true });
            }
        }, 1200);
    });
}

function voltarParaLogin() {
    alert("Redirecionando para a tela de login...");
    // window.location.href = "login.html";
}

btnVoltar.addEventListener('click', voltarParaLogin);

// Permitir cadastrar apertando Enter no campo de confirmar senha
document.getElementById('confirmar_senha').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        btnCadastrar.click();
    }
});