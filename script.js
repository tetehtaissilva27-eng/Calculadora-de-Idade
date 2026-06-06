const ANO_ATUAL = 2022;
const ANO_MIN   = 1922;
const ANO_MAX   = 2021;

const inputNome    = document.getElementById('nome');
const inputAno     = document.getElementById('ano');
const erroAno      = document.getElementById('erro-ano');
const btnCalcular  = document.getElementById('btn-calcular');
const resultado    = document.getElementById('resultado');
const resNome      = document.getElementById('res-nome');
const resIdade     = document.getElementById('res-idade');

/* ── Validação do ano ── */
function validarAno() {
  const valor = inputAno.value.trim();

  // Campo vazio
  if (valor === '') {
    setErro('Por favor, informe o ano de nascimento.');
    return false;
  }

  // Não é número inteiro
  if (!/^\d+$/.test(valor)) {
    setErro('Digite apenas números no campo de ano.');
    return false;
  }

  const ano = parseInt(valor, 10);

  if (ano < ANO_MIN || ano > ANO_MAX) {
    setErro(`O ano deve estar entre ${ANO_MIN} e ${ANO_MAX}.`);
    return false;
  }

  limparErro();
  return true;
}

/* ── Helpers de erro ── */
function setErro(msg) {
  erroAno.textContent = msg;
  inputAno.classList.add('is-error');

  // Remove a classe de animação para poder re-disparar
  inputAno.addEventListener('animationend', () => {
    inputAno.classList.remove('is-error');
    // Mantém a borda vermelha sem a animação de shake
    inputAno.style.borderColor = 'var(--error)';
    inputAno.style.boxShadow   = '0 0 0 3px rgba(192,57,43,.12)';
  }, { once: true });
}

function limparErro() {
  erroAno.textContent    = '';
  inputAno.classList.remove('is-error');
  inputAno.style.borderColor = '';
  inputAno.style.boxShadow   = '';
}

/* ── Limpa erro ao digitar ── */
inputAno.addEventListener('input', () => {
  if (erroAno.textContent) limparErro();
});

/* ── Calcular ao clicar ── */
btnCalcular.addEventListener('click', calcular);

/* ── Calcular ao pressionar Enter em qualquer campo ── */
[inputNome, inputAno].forEach(el =>
  el.addEventListener('keydown', e => { if (e.key === 'Enter') calcular(); })
);

function calcular() {
  const nome = inputNome.value.trim();

  if (!validarAno()) {
    inputAno.focus();
    // Esconde resultado anterior se houver
    resultado.hidden = true;
    return;
  }

  const ano   = parseInt(inputAno.value.trim(), 10);
  const idade = ANO_ATUAL - ano;

  // Monta o nome para exibir (usa "Usuário" se o campo estiver vazio)
  const nomeExibido = nome || 'Usuário';

  resNome.textContent  = nomeExibido;
  resIdade.textContent = idade;

  // Força re-animação removendo e readicionando o elemento
  resultado.hidden = true;
  requestAnimationFrame(() => {
    resultado.hidden = false;
  });
}