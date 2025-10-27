// ===============================================
// SCRIPT.JS FINAL COM SUPORTE A MÚLTIPLOS USUÁRIOS
// ===============================================

// Simulação de Banco de Dados:
// Este objeto armazenará os e-mails (chaves) e as senhas (valores).
// Novos usuários cadastrados ou com senha redefinida serão armazenados aqui.
let USUARIOS = {
    "aluno@menu.com": "123456" // Usuário inicial para demonstração
};

// ===============================================
// VARIÁVEIS DE TELA E ELEMENTOS
// ===============================================

const telaLogin = document.getElementById('tela-login');
const telaCadastro = document.getElementById('tela-cadastro');
const telaRedefinir = document.getElementById('tela-redefinir');
const telaCardapio = document.getElementById('tela-cardapio');
const logoArea = document.querySelector('.logo-area'); 

// Login
const formLogin = document.getElementById('form-login');
const emailLoginInput = document.getElementById('login-email'); 
const senhaLoginInput = document.getElementById('senha');      
const btnEntrar = document.getElementById('btnEntrar');
const btnText = document.getElementById('btnText');
const spinner = btnEntrar ? btnEntrar.querySelector('.fa-spinner') : null;
const erroLogin = document.getElementById('erro-login');

// Cadastro
const formCadastro = telaCadastro ? telaCadastro.querySelector('form') : null;
const nomeCadastroInput = formCadastro ? formCadastro.querySelector('input[type="text"]') : null;
const emailCadastroInput = formCadastro ? formCadastro.querySelector('input[type="email"]') : null;
const senhaCadastroInput = formCadastro ? formCadastro.querySelector('input[type="password"]') : null;


// Redefinir Senha
const formRedefinir = document.getElementById('form-redefinir');
const redefinirEmailInput = formRedefinir ? formRedefinir.querySelector('input[type="email"]') : null;
const novaSenhaInput = document.getElementById('nova-senha');
const confirmarSenhaInput = document.getElementById('confirmar-senha');
const erroRedefinir = document.getElementById('erro-redefinir');


// ===============================================
// 1. FUNÇÕES DE SUPORTE
// ===============================================

function alternarTela(telaMostrar, telaOcultar) {
    if (telaOcultar) telaOcultar.style.display = 'none';
    if (telaMostrar) telaMostrar.style.display = 'block';
    
    // Se estiver voltando para o login, remove a classe de tela cheia do corpo
    if (telaMostrar === telaLogin) {
        document.body.classList.remove('cardapio-full-screen');
    }
}

// --- 2. ALTERNAR VISUALIZAÇÃO DA SENHA ---
if (senhaLoginInput) {
    const toggleSenha = document.getElementById('toggleSenha');
    toggleSenha.addEventListener('click', () => {
        const tipo = senhaLoginInput.getAttribute('type') === 'password' ? 'text' : 'password';
        senhaLoginInput.setAttribute('type', tipo);
        toggleSenha.classList.toggle('fa-eye');
        toggleSenha.classList.toggle('fa-eye-slash');
    });
}


// ===============================================
// 3. LÓGICA DE TRANSIÇÃO DE TELAS
// ===============================================

// Botão Cadastrar -> Tela Cadastro
document.getElementById('btnCadastrar').addEventListener('click', (e) => {
    e.preventDefault();
    alternarTela(telaCadastro, telaLogin);
});

// Botão Esqueci Senha -> Tela Redefinir
document.getElementById('btnEsqueci').addEventListener('click', (e) => {
    e.preventDefault();
    alternarTela(telaRedefinir, telaLogin);
});

// Voltar Login (do Cadastro)
document.getElementById('voltarLogin1').addEventListener('click', (e) => {
    e.preventDefault();
    alternarTela(telaLogin, telaCadastro);
    if (logoArea) logoArea.style.display = 'block'; 
});

// Voltar Login (do Redefinir)
document.getElementById('voltarLogin2').addEventListener('click', (e) => {
    e.preventDefault();
    alternarTela(telaLogin, telaRedefinir);
    if (logoArea) logoArea.style.display = 'block'; 
});


// ===============================================
// 4. LÓGICA DE CADASTRO
// ===============================================

if (formCadastro) {
    formCadastro.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = emailCadastroInput.value.trim();
        const senha = senhaCadastroInput.value.trim();
        
        if (USUARIOS[email]) {
            alert("Este e-mail já está cadastrado!");
            return;
        }

        // Armazena o novo usuário no objeto (simulação de DB)
        USUARIOS[email] = senha; 

        alert(`Cadastro realizado com sucesso! E-mail: ${email}. Use esta senha para logar.`);
        
        // Limpar formulário e voltar para a tela de login
        formCadastro.reset();
        alternarTela(telaLogin, telaCadastro);

        // Preenche o campo de login com o e-mail recém-cadastrado
        emailLoginInput.value = email;
    });
}


// ===============================================
// 5. LÓGICA DE LOGIN
// ===============================================

if (formLogin) {
    formLogin.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = emailLoginInput.value.trim();
        const senha = senhaLoginInput.value.trim();

        // Iniciar feedback visual (Carregando...)
        if (btnEntrar) btnEntrar.disabled = true;
        if (btnText) btnText.textContent = 'Acessando...';
        if (spinner) spinner.style.display = 'inline-block';
        if (erroLogin) erroLogin.style.display = 'none';

        // Simulação de requisição (delay de 1.5 segundos)
        setTimeout(() => {
            
            // Verifica se o usuário existe E se a senha confere
            if (USUARIOS[email] && USUARIOS[email] === senha) { 
                // LOGIN BEM-SUCEDIDO
                
                // Transição para tela cheia e Cardápio
                document.body.classList.add('cardapio-full-screen'); 
                if (telaLogin) telaLogin.style.display = 'none'; 
                if (telaCardapio) telaCardapio.style.display = 'flex'; 
                if (logoArea) logoArea.style.display = 'none';
                
                // Resetar o botão e formulário 
                formLogin.reset();
            } else {
                // LOGIN FALHOU
                if (erroLogin) {
                    erroLogin.style.display = 'block';
                    erroLogin.textContent = 'Usuário ou senha inválidos.';
                }
            }

            // Restaurar o botão
            if (btnText) btnText.textContent = 'Entrar';
            if (spinner) spinner.style.display = 'none';
            if (btnEntrar) btnEntrar.disabled = false;

        }, 1500); 
    });
}


// ===============================================
// 6. LÓGICA DE REDEFINIÇÃO DE SENHA
// ===============================================

if (formRedefinir) {
    formRedefinir.addEventListener('submit', (e) => {
        e.preventDefault();

        const emailRedefinir = redefinirEmailInput.value.trim();
        const novaSenha = novaSenhaInput.value.trim();
        const confirmarSenha = confirmarSenhaInput.value.trim();

        if (!USUARIOS[emailRedefinir]) {
            if (erroRedefinir) {
                erroRedefinir.style.display = 'block';
                erroRedefinir.textContent = 'Este e-mail não está cadastrado.';
            }
        } else if (novaSenha === '' || confirmarSenha === '') {
            if (erroRedefinir) {
                erroRedefinir.style.display = 'block';
                erroRedefinir.textContent = 'Preencha todos os campos de senha!';
            }
        } else if (novaSenha.length < 6) {
            // Exemplo de validação de senha (mínimo de 6 caracteres)
            if (erroRedefinir) {
                erroRedefinir.style.display = 'block';
                erroRedefinir.textContent = 'A nova senha deve ter pelo menos 6 caracteres.';
            }
        } else if (novaSenha !== confirmarSenha) {
            if (erroRedefinir) {
                erroRedefinir.style.display = 'block';
                erroRedefinir.textContent = 'As senhas não coincidem!';
            }
        } else {
            // Senhas válidas e coincidentes. ATUALIZA A SENHA NO "BANCO DE DADOS"
            if (erroRedefinir) erroRedefinir.style.display = 'none';
            
            // ATUALIZA A SENHA DO USUÁRIO ESPECÍFICO NO OBJETO USUARIOS
            USUARIOS[emailRedefinir] = novaSenha;

            alert(`Senha redefinida com sucesso para ${emailRedefinir}!`);

            // Voltar para a tela de login
            formRedefinir.reset(); 
            alternarTela(telaLogin, telaRedefinir);
        }
    });
}