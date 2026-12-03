
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendEmailVerification,
    sendPasswordResetEmail,
    signOut,
    onAuthStateChanged,
    updateProfile
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

/* =========================================
   CONFIGURAÇÃO FIREBASE
========================================= */

const firebaseConfig = {
    apiKey: "COLE_AQUI_SUA_API_KEY",
    authDomain: "d4rk-side-store.firebaseapp.com",
    projectId: "d4rk-side-store",
    storageBucket: "COLE_AQUI_SEU_STORAGE_BUCKET",
    messagingSenderId: "COLE_AQUI_SEU_MESSAGING_SENDER_ID",
    appId: "1:960028822311:web:f4f8b1fe2185909274b702"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

/* =========================================
   ELEMENTOS HTML
========================================= */

const modal = document.getElementById("modal-conta");

const formularioCadastro = document.getElementById("form-cadastro");
const formularioLogin = document.getElementById("form-login");

const mensagem = document.getElementById("mensagem-conta");

const botaoConta = document.getElementById("abrir-conta");
const botaoFechar = document.getElementById("fechar-modal-conta");

const botaoMostrarCadastro = document.getElementById("mostrar-cadastro");
const botaoMostrarLogin = document.getElementById("mostrar-login");

const usuarioLogado = document.getElementById("usuario-logado");
const nomeUsuario = document.getElementById("nome-usuario");
const botaoSair = document.getElementById("sair-conta");

const mostrarSenhas = document.getElementById("mostrar-senhas");

/* =========================================
   MENSAGENS
========================================= */

function mostrarMensagem(texto, erro = false) {

    if (!mensagem) return;

    mensagem.textContent = texto;

    mensagem.className = erro
        ? "mensagem-conta erro"
        : "mensagem-conta sucesso";
}

function traduzirErro(erro) {

    const erros = {
        "auth/email-already-in-use":
            "Este e-mail já possui uma conta.",

        "auth/invalid-email":
            "Digite um endereço de e-mail válido.",

        "auth/weak-password":
            "A senha precisa ter pelo menos 6 caracteres.",

        "auth/user-not-found":
            "Nenhuma conta foi encontrada com esse e-mail.",

        "auth/wrong-password":
            "Senha incorreta.",

        "auth/invalid-credential":
            "E-mail ou senha incorretos.",

        "auth/too-many-requests":
            "Muitas tentativas. Aguarde um pouco.",

        "auth/network-request-failed":
            "Erro de conexão. Verifique sua internet.",

        "auth/operation-not-allowed":
            "Ative o login por e-mail e senha no Firebase.",

        "auth/unauthorized-domain":
            "Este domínio não está autorizado no Firebase."
    };

    return erros[erro.code] ||
        "Não foi possível concluir a operação. Tente novamente.";
}

/* =========================================
   ABRIR E FECHAR MODAL
========================================= */

function abrirModal() {

    if (!modal) return;

    modal.hidden = false;

    mostrarFormulario("login");
    mostrarMensagem("");
}

function fecharModal() {

    if (!modal) return;

    modal.hidden = true;
}

function mostrarFormulario(tipo) {

    if (!formularioCadastro || !formularioLogin) return;

    formularioCadastro.hidden = tipo !== "cadastro";
    formularioLogin.hidden = tipo !== "login";

    mostrarMensagem("");
}

botaoConta?.addEventListener("click", abrirModal);

botaoFechar?.addEventListener("click", fecharModal);

modal?.addEventListener("click", evento => {

    if (evento.target === modal) {
        fecharModal();
    }
});

botaoMostrarCadastro?.addEventListener("click", () => {
    mostrarFormulario("cadastro");
});

botaoMostrarLogin?.addEventListener("click", () => {
    mostrarFormulario("login");
});

/* =========================================
   MOSTRAR E OCULTAR SENHAS
========================================= */

mostrarSenhas?.addEventListener("change", () => {

    const camposSenha = [
        document.getElementById("login-senha"),
        document.getElementById("cadastro-senha"),
        document.getElementById("cadastro-confirmar-senha")
    ];

    camposSenha.forEach(campo => {

        if (!campo) return;

        campo.type = mostrarSenhas.checked
            ? "text"
            : "password";
    });
});

/* =========================================
   CADASTRO
========================================= */

formularioCadastro?.addEventListener("submit", async evento => {

    evento.preventDefault();

    const nome = document
        .getElementById("cadastro-nome")?.value.trim();

    const email = document
        .getElementById("cadastro-email")?.value.trim();

    const senha = document
        .getElementById("cadastro-senha")?.value;

    const confirmarSenha = document
        .getElementById("cadastro-confirmar-senha")?.value;

    if (!nome || !email || !senha || !confirmarSenha) {
        mostrarMensagem("Preencha todos os campos.", true);
        return;
    }

    if (senha.length < 6) {
        mostrarMensagem(
            "A senha precisa ter pelo menos 6 caracteres.",
            true
        );
        return;
    }

    if (senha !== confirmarSenha) {
        mostrarMensagem("As senhas não coincidem.", true);
        return;
    }

    const botao = formularioCadastro.querySelector(
        "button[type='submit']"
    );

    if (botao) {
        botao.disabled = true;
        botao.textContent = "CRIANDO CONTA...";
    }

    try {

        const credencial = await createUserWithEmailAndPassword(
            auth,
            email,
            senha
        );

        await updateProfile(credencial.user, {
            displayName: nome
        });

        await sendEmailVerification(credencial.user);

        await signOut(auth);

        formularioCadastro.reset();

        mostrarMensagem(
            "Conta criada! Enviamos um link de confirmação para seu e-mail. Verifique também a caixa de spam."
        );

    } catch (erro) {

        console.error("Erro no cadastro:", erro);

        mostrarMensagem(traduzirErro(erro), true);

    } finally {

        if (botao) {
            botao.disabled = false;
            botao.textContent = "CRIAR CONTA";
        }
    }
});

/* =========================================
   LOGIN
========================================= */

formularioLogin?.addEventListener("submit", async evento => {

    evento.preventDefault();

    const email = document
        .getElementById("login-email")?.value.trim();

    const senha = document
        .getElementById("login-senha")?.value;

    if (!email || !senha) {
        mostrarMensagem("Preencha o e-mail e a senha.", true);
        return;
    }

    const botao = formularioLogin.querySelector(
        "button[type='submit']"
    );

    if (botao) {
        botao.disabled = true;
        botao.textContent = "ENTRANDO...";
    }

    try {

        const credencial = await signInWithEmailAndPassword(
            auth,
            email,
            senha
        );

        await credencial.user.reload();

        if (!credencial.user.emailVerified) {

            await sendEmailVerification(credencial.user);

            await signOut(auth);

            mostrarMensagem(
                "Seu e-mail ainda não foi confirmado. Enviamos outro link de verificação."
            );

            return;
        }

        formularioLogin.reset();

        fecharModal();

    } catch (erro) {

        console.error("Erro no login:", erro);

        mostrarMensagem(traduzirErro(erro), true);

    } finally {

        if (botao) {
            botao.disabled = false;
            botao.textContent = "ENTRAR";
        }
    }
});

/* =========================================
   RECUPERAR SENHA
========================================= */

document.getElementById("recuperar-senha")
    ?.addEventListener("click", async () => {

        const email = document
            .getElementById("login-email")?.value.trim();

        if (!email) {
            mostrarMensagem(
                "Digite seu e-mail no campo de login.",
                true
            );
            return;
        }

        try {

            await sendPasswordResetEmail(auth, email);

            mostrarMensagem(
                "Enviamos um link para redefinir sua senha ao seu e-mail."
            );

        } catch (erro) {

            console.error("Erro ao recuperar senha:", erro);

            mostrarMensagem(traduzirErro(erro), true);
        }
    });

/* =========================================
   SAIR DA CONTA
========================================= */

botaoSair?.addEventListener("click", async () => {

    try {

        await signOut(auth);

        mostrarMensagem("Você saiu da sua conta.");

    } catch (erro) {

        console.error("Erro ao sair:", erro);
    }
});

/* =========================================
   VERIFICAR USUÁRIO LOGADO
========================================= */

onAuthStateChanged(auth, async usuario => {

    if (usuario) {

        try {

            await usuario.reload();

            if (usuario.emailVerified) {

                if (botaoConta) {
                    botaoConta.hidden = true;
                }

                if (usuarioLogado) {
                    usuarioLogado.hidden = false;
                }

                if (nomeUsuario) {
                    nomeUsuario.textContent =
                        usuario.displayName || usuario.email;
                }

            } else {

                if (botaoConta) {
                    botaoConta.hidden = false;
                }

                if (usuarioLogado) {
                    usuarioLogado.hidden = true;
                }
            }

        } catch (erro) {

            console.error("Erro ao verificar usuário:", erro);
        }

    } else {

        if (botaoConta) {
            botaoConta.hidden = false;
        }

        if (usuarioLogado) {
            usuarioLogado.hidden = true;
        }
    }
});

console.log("Firebase Authentication inicializado.");
