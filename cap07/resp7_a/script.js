const inputMensagem = document.querySelector("#inNome");
const botaoCriptografar = document.querySelector("#btGerar");
const botaoDescriptografar = document.querySelector("#btLimpar");
const saidaMensagem = document.querySelector("#mensagem");

function criptografar() {
  const texto = inputMensagem.value.trim();

  if (!texto) {
    saidaMensagem.textContent = "Por favor, digite uma mensagem!";
    inputMensagem.focus(); // Coloca o cursor de volta se estiver vazio
    return;
  }

  let pares = "";
  let impares = "";

  for (let i = 0; i < texto.length; i++) {
    if ((i + 1) % 2 === 0) {
      pares += texto[i];
    } else {
      impares += texto[i];
    }
  }

  const textoCifrado = pares + impares;
  saidaMensagem.textContent = `Criptografado: ${textoCifrado}`;

  inputMensagem.value = ""; // Limpa a caixinha de texto
  inputMensagem.focus();     // Devolve o cursor piscando para dentro dela
}

function descriptografar() {
  const texto = inputMensagem.value.trim();

  if (!texto) {
    saidaMensagem.textContent = "Digite o texto cifrado no campo para recuperar!";
    inputMensagem.focus();
    return;
  }

  const qtdPares = Math.floor(texto.length / 2);
  const pares = texto.slice(0, qtdPares);
  const impares = texto.slice(qtdPares);

  let original = "";

  for (let i = 0; i < qtdPares; i++) {
    original += impares[i];
    original += pares[i];
  }

  if (impares.length > pares.length) {
    original += impares[impares.length - 1];
  }

  saidaMensagem.textContent = `Original: ${original}`;

  inputMensagem.value = "";
  inputMensagem.focus();
}
botaoCriptografar.addEventListener("click", criptografar);
botaoDescriptografar.addEventListener("click", descriptografar);