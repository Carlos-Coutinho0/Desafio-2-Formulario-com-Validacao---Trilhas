const form = document.querySelector(".registration-form");

function validarCPF(cpf) {
  if (/^(\d)\1+$/.test(cpf)) return false;

  let soma = 0;

  for (let i = 0; i < 9; i++) {
    soma += Number(cpf[i]) * (10 - i);
  }

  let digito = (soma * 10) % 11;
  if (digito === 10) digito = 0;
  if (digito !== Number(cpf[9])) return false;

  soma = 0;

  for (let i = 0; i < 10; i++) {
    soma += Number(cpf[i]) * (11 - i);
  }

  digito = (soma * 10) % 11;
  if (digito === 10) digito = 0;

  return digito === Number(cpf[10]);
}


function validarData(data) {
  const partes = data.split("/");
  if (partes.length !== 3 || !/^\d{2}\/\d{2}\/\d{4}$/.test(data)) {
    return false;
  }

  const dia = Number(partes[0]);
  const mes = Number(partes[1]);
  const ano = Number(partes[2]);
  const dataNascimento = new Date(ano, mes - 1, dia);
  const dataHoje = new Date();
  dataHoje.setHours(0, 0, 0, 0);

  return dataNascimento.getFullYear() === ano
    && dataNascimento.getMonth() === mes - 1
    && dataNascimento.getDate() === dia
    && dataNascimento <= dataHoje;
}


form.addEventListener("submit", (event) => {
  function valor(id) {
      return document.querySelector(`#${id}`).value.trim();
  }

  const cpf = valor("cpf").replace(/[.-]/g, "");
  const telefone = valor("phone");

  const erros = {
    "phone-error": {
      campoId: "phone",
      valido: /^[\d\s()-]+$/.test(telefone) && [10, 11].includes(telefone.replace(/\D/g, "").length),
      mensagemErro: "Insira um número válido."
    },
    "email-error": {
      campoId: "email",
      valido: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor("email")),
      mensagemErro: "Insira um e-mail válido."
    },
    "cpf-error": {
      campoId: "cpf",
      valido: /^\d{11}$/.test(cpf) && validarCPF(cpf),
      mensagemErro: "Insira um CPF válido."
    },
    "birth-date-error": {
      campoId: "birth-date",
      valido: validarData(valor("birth-date")),
      mensagemErro: "Insira uma data válida."
    }
  };

  let primeiroErro = null;

  for (const erroId in erros) {
    const erro = erros[erroId];
    const elementoErro = document.getElementById(erroId);
    elementoErro.textContent = erro.valido ? "" : erro.mensagemErro;

    const campo = document.getElementById(erro.campoId);
    campo.setAttribute("aria-invalid", !erro.valido);

    if (!erro.valido && !primeiroErro) primeiroErro = campo;
  }

  if (primeiroErro) {
    event.preventDefault();
    primeiroErro.focus();
  }
});