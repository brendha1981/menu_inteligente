// ===============================================
// SCRIPT.JS - VERSÃO CORRIGIDA COM RESUMO FUNCIONAL
// ===============================================

// Banco de Dados
let USUARIOS = JSON.parse(localStorage.getItem("usuarios")) || {
    "aluno@menu.com": {
        senha: "123456",
        nome: "Aluno Exemplo",
        tipo: "aluno",
        restricao: "nao"
    }
};

// Sistema de escolhas
let ESCOLHAS_USUARIO = JSON.parse(localStorage.getItem("escolhasUsuario")) || {
    segunda: { cafe: {}, almoco: {}, lanche: {} },
    terca: { cafe: {}, almoco: {}, lanche: {} },
    quarta: { cafe: {}, almoco: {}, lanche: {} },
    quinta: { cafe: {}, almoco: {}, lanche: {} },
    sexta: { cafe: {}, almoco: {}, lanche: {} },
    vegetariano: { cafe: {}, almoco: {}, lanche: {} }
};

// ===============================================
// FUNÇÕES DE ARMAZENAMENTO
// ===============================================

function salvarUsuarios() {
    localStorage.setItem("usuarios", JSON.stringify(USUARIOS));
}

function salvarEscolhas() {
    localStorage.setItem("escolhasUsuario", JSON.stringify(ESCOLHAS_USUARIO));
    console.log('💾 Escolhas salvas:', ESCOLHAS_USUARIO);
}

// ===============================================
// CONTROLE DE TELAS
// ===============================================

function mostrarTelaLogin() {
    document.getElementById('pagina-inicial').style.display = 'none';
    document.getElementById('tela-cardapio').style.display = 'none';
    document.querySelector('.container').style.display = 'flex';
    document.body.style.display = 'flex';
    document.getElementById('tela-login').style.display = 'block';
    document.getElementById('tela-cadastro').style.display = 'none';
    document.getElementById('tela-redefinir').style.display = 'none';
}

function mostrarPaginaInicial() {
    document.querySelector('.container').style.display = 'none';
    document.getElementById('tela-cardapio').style.display = 'none';
    document.getElementById('pagina-inicial').style.display = 'block';
    document.body.style.display = 'block';
}

function mostrarCardapio() {
    document.querySelector('.container').style.display = 'none';
    document.getElementById('pagina-inicial').style.display = 'none';
    document.getElementById('tela-cardapio').style.display = 'block';
    document.body.style.display = 'block';
    
    // Inicializar itens do cardápio
    setTimeout(() => {
        inicializarItensCardapio();
        atualizarResumoVotacao(); // Atualizar resumo ao abrir
    }, 100);
}

function alternarParaCadastro() {
    document.getElementById('tela-login').style.display = 'none';
    document.getElementById('tela-cadastro').style.display = 'block';
}

function alternarParaRedefinir() {
    document.getElementById('tela-login').style.display = 'none';
    document.getElementById('tela-redefinir').style.display = 'block';
}

function voltarParaLogin() {
    document.getElementById('tela-login').style.display = 'block';
    document.getElementById('tela-cadastro').style.display = 'none';
    document.getElementById('tela-redefinir').style.display = 'none';
}

// ===============================================
// SISTEMA DE LOGIN E CADASTRO
// ===============================================

document.getElementById('form-login').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value.trim();
    const senha = document.getElementById('senha').value.trim();

    if (USUARIOS[email] && USUARIOS[email].senha === senha) {
        localStorage.setItem('usuarioLogado', JSON.stringify({
            email: email,
            nome: USUARIOS[email].nome,
            tipo: USUARIOS[email].tipo,
            restricao: USUARIOS[email].restricao
        }));
        this.reset();
        mostrarPaginaInicial();
    } else {
        document.getElementById('erro-login').style.display = 'block';
    }
});

document.getElementById('form-cadastro').addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('cadastro-nome').value.trim();
    const email = document.getElementById('cadastro-email').value.trim();
    const senha = document.getElementById('cadastro-senha').value.trim();
    const tipo = document.getElementById('cadastro-tipo').value;
    const restricao = document.getElementById('cadastro-restricao').value;
    
    if (!nome || !email || !senha || !tipo || !restricao) {
        alert("Por favor, preencha todos os campos!");
        return;
    }
    
    if (USUARIOS[email]) {
        alert("Este e-mail já está cadastrado!");
        return;
    }

    USUARIOS[email] = { senha, nome, tipo, restricao };
    salvarUsuarios();
    alert(`Cadastro realizado com sucesso!\n\nFaça login para continuar.`);
    this.reset();
    mostrarTelaLogin();
    document.getElementById('login-email').value = email;
});

// ===============================================
// SISTEMA DE SELEÇÃO E QUANTIDADE - CORRIGIDO
// ===============================================

function alterarQuantidade(botao, mudanca) {
    const quantidadeElement = botao.closest('.controle-quantidade').querySelector('.quantidade');
    let quantidadeAtual = parseInt(quantidadeElement.getAttribute('data-quantidade'));
    let novaQuantidade = quantidadeAtual + mudanca;
    
    if (novaQuantidade >= 0 && novaQuantidade <= 2) {
        quantidadeAtual = novaQuantidade;
        quantidadeElement.setAttribute('data-quantidade', quantidadeAtual);
        quantidadeElement.textContent = quantidadeAtual;
        
        const btnDiminuir = botao.closest('.controle-quantidade').querySelector('.btn-diminuir');
        if (btnDiminuir) {
            btnDiminuir.disabled = quantidadeAtual === 0;
        }
        
        const itemRefeicao = botao.closest('.item-refeicao');
        salvarEscolhaItem(itemRefeicao, quantidadeAtual);
    }
}

function selecionarItem(item) {
    item.classList.toggle('selecionado');
    const quantidade = item.classList.contains('selecionado') ? 1 : 0;
    salvarEscolhaItem(item, quantidade);
}

// ===============================================
// FUNÇÃO CRÍTICA CORRIGIDA: salvarEscolhaItem
// ===============================================

function salvarEscolhaItem(itemRefeicao, quantidade) {
    const refeicaoContainer = itemRefeicao.closest('.refeicao');
    const diaContainer = itemRefeicao.closest('.dia-cardapio');
    
    if (!refeicaoContainer || !diaContainer) {
        console.error('❌ Erro: Container não encontrado');
        return;
    }
    
    const nomeItem = itemRefeicao.querySelector('.nome-item').textContent.trim();
    const tipoRefeicaoTexto = refeicaoContainer.querySelector('h4').textContent.trim();
    const diaSemanaTexto = diaContainer.querySelector('h3').textContent.trim();
    
    console.log('🔍 Detectado:', {
        dia: diaSemanaTexto,
        refeicao: tipoRefeicaoTexto,
        item: nomeItem,
        quantidade: quantidade
    });
    
    // CORREÇÃO: Mapear EXATAMENTE como está no HTML
    const diasMap = {
        'Segunda-feira': 'segunda',
        'Terça-feira': 'terca',
        'Quarta-feira': 'quarta',
        'Quinta-feira': 'quinta',
        'Sexta-feira': 'sexta'
    };
    
    // CORREÇÃO CRÍTICA: Extrair texto da refeição removendo ícones
    // Os títulos têm formato: "🍴 Café da Manhã" ou com ícone Font Awesome
    let refeicaoLimpa = tipoRefeicaoTexto;
    
    // Remover emojis e ícones
    refeicaoLimpa = refeicaoLimpa.replace(/[\u{1F300}-\u{1F9FF}]/gu, '').trim();
    // Remover possíveis espaços extras do início
    refeicaoLimpa = refeicaoLimpa.replace(/^\s+/, '');
    
    // Se ainda tiver ícone (Font Awesome renderizado como texto), pegar apenas o texto depois
    const partes = refeicaoLimpa.split(/\s+/);
    if (partes.length > 1 && partes[0].length < 3) {
        refeicaoLimpa = partes.slice(1).join(' ');
    }
    
    const refeicoesMap = {
        'Café da Manhã': 'cafe',
        'Almoço': 'almoco',
        'Lanche da Tarde': 'lanche'
    };
    
    // Verificar também o título do cardápio vegetariano
    let dia = diasMap[diaSemanaTexto];
    
    // Se não encontrou no mapa normal, verificar se é vegetariano
    if (!dia && diaSemanaTexto.includes('Vegetariano')) {
        dia = 'vegetariano';
    }
    
    const refeicao = refeicoesMap[refeicaoLimpa];
    
    console.log('✅ Mapeado para:', { dia, refeicao });
    
    if (dia && refeicao) {
        if (!ESCOLHAS_USUARIO[dia]) {
            ESCOLHAS_USUARIO[dia] = { cafe: {}, almoco: {}, lanche: {} };
        }
        if (!ESCOLHAS_USUARIO[dia][refeicao]) {
            ESCOLHAS_USUARIO[dia][refeicao] = {};
        }
        
        if (quantidade > 0) {
            ESCOLHAS_USUARIO[dia][refeicao][nomeItem] = quantidade;
        } else {
            delete ESCOLHAS_USUARIO[dia][refeicao][nomeItem];
        }
        
        salvarEscolhas();
        atualizarResumoVotacao(); // ← SEMPRE ATUALIZAR O RESUMO
    } else {
        console.error('❌ Erro no mapeamento:', {
            diaOriginal: diaSemanaTexto,
            diaMap: dia,
            refeicaoOriginal: tipoRefeicaoTexto,
            refeicaoLimpa: refeicaoLimpa,
            refeicaoMap: refeicao
        });
    }
}

function inicializarItensCardapio() {
    console.log('🔄 Inicializando itens do cardápio...');
    
    // Inicializar itens com seleção simples
    const itensSelecao = document.querySelectorAll('.item-refeicao.com-selecao');
    itensSelecao.forEach(item => {
        const nomeItem = item.querySelector('.nome-item').textContent.trim();
        const refeicaoContainer = item.closest('.refeicao');
        const diaContainer = item.closest('.dia-cardapio');
        
        if (!refeicaoContainer || !diaContainer) return;
        
        const tipoRefeicaoTexto = refeicaoContainer.querySelector('h4').textContent.trim();
        const diaSemanaTexto = diaContainer.querySelector('h3').textContent.trim();
        
        const diasMap = {
            'Segunda-feira': 'segunda',
            'Terça-feira': 'terca',
            'Quarta-feira': 'quarta',
            'Quinta-feira': 'quinta',
            'Sexta-feira': 'sexta'
        };
        
        let refeicaoLimpa = tipoRefeicaoTexto.replace(/[\u{1F300}-\u{1F9FF}]/gu, '').trim();
        const partes = refeicaoLimpa.split(/\s+/);
        if (partes.length > 1 && partes[0].length < 3) {
            refeicaoLimpa = partes.slice(1).join(' ');
        }
        
        const refeicoesMap = {
            'Café da Manhã': 'cafe',
            'Almoço': 'almoco',
            'Lanche da Tarde': 'lanche'
        };
        
        let dia = diasMap[diaSemanaTexto];
        if (!dia && diaSemanaTexto.includes('Vegetariano')) {
            dia = 'vegetariano';
        }
        
        const refeicao = refeicoesMap[refeicaoLimpa];
        
        if (dia && refeicao && ESCOLHAS_USUARIO[dia] && ESCOLHAS_USUARIO[dia][refeicao] && ESCOLHAS_USUARIO[dia][refeicao][nomeItem]) {
            const quantidade = ESCOLHAS_USUARIO[dia][refeicao][nomeItem];
            if (quantidade > 0) {
                item.classList.add('selecionado');
            }
        }
    });
    
    // Inicializar itens com quantidade (pães)
    const itensQuantidade = document.querySelectorAll('.item-refeicao.com-quantidade');
    itensQuantidade.forEach(item => {
        const nomeItem = item.querySelector('.nome-item').textContent.trim();
        const refeicaoContainer = item.closest('.refeicao');
        const diaContainer = item.closest('.dia-cardapio');
        
        if (!refeicaoContainer || !diaContainer) return;
        
        const tipoRefeicaoTexto = refeicaoContainer.querySelector('h4').textContent.trim();
        const diaSemanaTexto = diaContainer.querySelector('h3').textContent.trim();
        
        const diasMap = {
            'Segunda-feira': 'segunda',
            'Terça-feira': 'terca',
            'Quarta-feira': 'quarta',
            'Quinta-feira': 'quinta',
            'Sexta-feira': 'sexta'
        };
        
        let refeicaoLimpa = tipoRefeicaoTexto.replace(/[\u{1F300}-\u{1F9FF}]/gu, '').trim();
        const partes = refeicaoLimpa.split(/\s+/);
        if (partes.length > 1 && partes[0].length < 3) {
            refeicaoLimpa = partes.slice(1).join(' ');
        }
        
        const refeicoesMap = {
            'Café da Manhã': 'cafe',
            'Almoço': 'almoco',
            'Lanche da Tarde': 'lanche'
        };
        
        let dia = diasMap[diaSemanaTexto];
        if (!dia && diaSemanaTexto.includes('Vegetariano')) {
            dia = 'vegetariano';
        }
        
        const refeicao = refeicoesMap[refeicaoLimpa];
        
        if (dia && refeicao && ESCOLHAS_USUARIO[dia] && ESCOLHAS_USUARIO[dia][refeicao] && ESCOLHAS_USUARIO[dia][refeicao][nomeItem]) {
            const quantidade = ESCOLHAS_USUARIO[dia][refeicao][nomeItem];
            const quantidadeElement = item.querySelector('.quantidade');
            
            if (quantidadeElement) {
                quantidadeElement.setAttribute('data-quantidade', quantidade);
                quantidadeElement.textContent = quantidade;
                
                const btnDiminuir = item.querySelector('.btn-diminuir');
                if (btnDiminuir) {
                    btnDiminuir.disabled = quantidade === 0;
                }
            }
        }
    });
}

// ===============================================
// SISTEMA DE RESUMO - CORRIGIDO E FUNCIONAL
// ===============================================

function atualizarResumoVotacao() {
    console.log('🔄 ATUALIZANDO RESUMO...');
    
    const resumoContainer = document.getElementById('resumo-votos');
    if (!resumoContainer) {
        console.error('❌ ERRO: Elemento resumo-votos não encontrado!');
        return;
    }
    
    console.log('📦 Dados para resumo:', ESCOLHAS_USUARIO);
    
    // Coletar todos os itens selecionados
    let totalItens = 0;
    const todosItens = [];
    
    for (const dia in ESCOLHAS_USUARIO) {
        if (ESCOLHAS_USUARIO.hasOwnProperty(dia)) {
            for (const refeicao in ESCOLHAS_USUARIO[dia]) {
                if (ESCOLHAS_USUARIO[dia].hasOwnProperty(refeicao)) {
                    for (const itemNome in ESCOLHAS_USUARIO[dia][refeicao]) {
                        const quantidade = ESCOLHAS_USUARIO[dia][refeicao][itemNome];
                        if (quantidade > 0) {
                            totalItens += quantidade;
                            todosItens.push({
                                dia: dia,
                                refeicao: refeicao,
                                nome: itemNome,
                                quantidade: quantidade
                            });
                        }
                    }
                }
            }
        }
    }
    
    console.log(`📈 Total de itens: ${totalItens}`, todosItens);
    
    if (totalItens === 0) {
        resumoContainer.innerHTML = '<p>Selecione os itens que você vai consumir para ver o resumo aqui.</p>';
        return;
    }
    
    // Agrupar por dia
    const itensPorDia = {};
    todosItens.forEach(item => {
        if (!itensPorDia[item.dia]) {
            itensPorDia[item.dia] = {};
        }
        if (!itensPorDia[item.dia][item.refeicao]) {
            itensPorDia[item.dia][item.refeicao] = [];
        }
        
        let textoItem = item.nome;
        if (item.quantidade > 1) {
            textoItem = `${item.quantidade}x ${item.nome}`;
        }
        itensPorDia[item.dia][item.refeicao].push(textoItem);
    });
    
    console.log('📦 Itens agrupados:', itensPorDia);
    
    // Gerar HTML do resumo
    let html = '';
    const ordemDias = ['segunda', 'terca', 'quarta', 'quinta', 'sexta', 'vegetariano'];
    
    ordemDias.forEach(dia => {
        if (itensPorDia[dia] && Object.keys(itensPorDia[dia]).length > 0) {
            const diaNome = getDiaNome(dia);
            html += `<div class="dia-resumo"><h4>${diaNome}</h4>`;
            
            const ordemRefeicoes = ['cafe', 'almoco', 'lanche'];
            
            ordemRefeicoes.forEach(refeicao => {
                if (itensPorDia[dia][refeicao] && itensPorDia[dia][refeicao].length > 0) {
                    const refeicaoNome = getRefeicaoNome(refeicao);
                    const itensTexto = itensPorDia[dia][refeicao].join(', ');
                    
                    html += `<div class="refeicao-resumo"><strong>${refeicaoNome}:</strong> ${itensTexto}</div>`;
                }
            });
            
            html += `</div>`;
        }
    });
    
    resumoContainer.innerHTML = html;
    console.log('✅ RESUMO ATUALIZADO COM SUCESSO!');
}

function getDiaNome(dia) {
    const dias = {
        'segunda': 'Segunda-feira',
        'terca': 'Terça-feira',
        'quarta': 'Quarta-feira',
        'quinta': 'Quinta-feira',
        'sexta': 'Sexta-feira',
        'vegetariano': 'Cardápio Vegetariano'
    };
    return dias[dia] || dia;
}

function getRefeicaoNome(refeicao) {
    const refeicoes = {
        'cafe': 'Café da Manhã',
        'almoco': 'Almoço',
        'lanche': 'Lanche da Tarde'
    };
    return refeicoes[refeicao] || refeicao;
}

function enviarEscolhas() {
    let totalItens = 0;
    
    for (const dia in ESCOLHAS_USUARIO) {
        for (const refeicao in ESCOLHAS_USUARIO[dia]) {
            for (const item in ESCOLHAS_USUARIO[dia][refeicao]) {
                const quantidade = ESCOLHAS_USUARIO[dia][refeicao][item];
                if (quantidade > 0) totalItens += quantidade;
            }
        }
    }
    
    if (totalItens === 0) {
        alert('❌ Por favor, selecione pelo menos um item antes de enviar.');
        return;
    }
    
    console.log('📤 Enviando escolhas:', ESCOLHAS_USUARIO);
    alert(`✅ Suas escolhas foram enviadas com sucesso!\n\nTotal de itens selecionados: ${totalItens}\n\nObrigado por participar! 🎉`);
}

// ===============================================
// EVENT LISTENERS
// ===============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log("🚀 Inicializando Menu Inteligente...");
    
    setTimeout(() => {
        mostrarTelaLogin();
    }, 50);

    // Redefinir Senha
    document.getElementById('form-redefinir').addEventListener('submit', function(e) {
        e.preventDefault();

        const email = document.getElementById('redefinir-email').value.trim();
        const novaSenha = document.getElementById('nova-senha').value.trim();
        const confirmarSenha = document.getElementById('confirmar-senha').value.trim();
        const erroRedefinir = document.getElementById('erro-redefinir');

        if (!USUARIOS[email]) {
            erroRedefinir.style.display = 'block';
        } else if (novaSenha.length < 6) {
            erroRedefinir.style.display = 'block';
            erroRedefinir.textContent = 'A senha deve ter pelo menos 6 caracteres.';
        } else if (novaSenha !== confirmarSenha) {
            erroRedefinir.style.display = 'block';
            erroRedefinir.textContent = 'As senhas não coincidem!';
        } else {
            erroRedefinir.style.display = 'none';
            USUARIOS[email].senha = novaSenha;
            salvarUsuarios();
            alert('Senha redefinida com sucesso!');
            this.reset();
            voltarParaLogin();
        }
    });

    // Navegação
    document.getElementById('btnCadastrar').addEventListener('click', (e) => {
        e.preventDefault();
        alternarParaCadastro();
    });

    document.getElementById('btnEsqueci').addEventListener('click', (e) => {
        e.preventDefault();
        alternarParaRedefinir();
    });

    document.getElementById('voltarLogin1').addEventListener('click', (e) => {
        e.preventDefault();
        voltarParaLogin();
    });

    document.getElementById('voltarLogin2').addEventListener('click', (e) => {
        e.preventDefault();
        voltarParaLogin();
    });

    document.getElementById('btnAbrirCardapio').addEventListener('click', (e) => {
        e.preventDefault();
        mostrarCardapio();
    });

    document.getElementById('btnVoltarInicial').addEventListener('click', (e) => {
        e.preventDefault();
        mostrarPaginaInicial();
    });

    // Logout
    document.getElementById('btnLogout').addEventListener('click', (e) => {
        e.preventDefault();
        if (confirm('Deseja realmente sair?')) {
            localStorage.removeItem('usuarioLogado');
            mostrarTelaLogin();
        }
    });

    document.getElementById('btnLogoutCardapio').addEventListener('click', (e) => {
        e.preventDefault();
        if (confirm('Deseja realmente sair?')) {
            localStorage.removeItem('usuarioLogado');
            mostrarTelaLogin();
        }
    });

    // Toggle password
    document.getElementById('toggleSenha').addEventListener('click', function() {
        const senhaInput = document.getElementById('senha');
        const tipo = senhaInput.getAttribute('type') === 'password' ? 'text' : 'password';
        senhaInput.setAttribute('type', tipo);
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });

    // Scroll suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.getAttribute('href') === '#cardapio') return;
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
});

// Funções globais
window.alterarQuantidade = alterarQuantidade;
window.selecionarItem = selecionarItem;
window.enviarEscolhas = enviarEscolhas;