const desafios = [
  {
    codigo: `
function misterio1(num) {
  let resultado = 0;
  while (num > 0) {
    resultado += num % 10;
    num = Math.floor(num / 10);
  }
  return resultado;
}
    `,
    func: function misterio1(num) {
      let resultado = 0;
      while (num > 0) {
        resultado += num % 10;
        num = Math.floor(num / 10);
      }
      return resultado;
    },
    resposta: "soma os dígitos"
  },
  {
    codigo: `
function misterio2(texto) {
  return texto.split("").reverse().join("");
}
    `,
    func: function misterio2(texto) {
      return texto.split("").reverse().join("");
    },
    resposta: "inverte o texto"
  },
  {
    codigo: `
function misterio3(n) {
  return n <= 1 ? 1 : n * misterio3(n - 1);
}
    `,
    func: function misterio3(n) {
      return n <= 1 ? 1 : n * misterio3(n - 1);
    },
    resposta: "calcula o fatorial"
  }
];

let nivel = 0;
let pontos = 0;

const codigoEl = document.getElementById("codigo");
const entradaTesteEl = document.getElementById("entradaTeste");
const resultadoEl = document.getElementById("resultado");
const respostaEl = document.getElementById("resposta");
const feedbackEl = document.getElementById("feedback");
const proximoBtn = document.getElementById("proximo");
const nivelEl = document.querySelector(".nivel");
const executarBtn = document.getElementById("executar");
const verificarBtn = document.getElementById("verificar");
const pontuacaoEl = document.getElementById("pontuacao");

function carregarNivel() {
  const d = desafios[nivel];
  codigoEl.textContent = d.codigo.trim();
  nivelEl.textContent = `Nível ${nivel + 1} de ${desafios.length}`;
  entradaTesteEl.value = "";
  respostaEl.value = "";
  resultadoEl.textContent = "";
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  proximoBtn.style.display = "none";
  pontuacaoEl.textContent = `Pontuação: ${pontos}`;
}

executarBtn.addEventListener("click", () => {
  const valor = entradaTesteEl.value;
  if (!valor) return alert("Digite um valor para testar!");
  try {
    const arg = isNaN(Number(valor)) ? valor : Number(valor);
    const saida = desafios[nivel].func(arg);
    resultadoEl.textContent = "🧠 Resultado misterioso: " + saida;
  } catch {
    resultadoEl.textContent = "⚠️ Erro ao executar o código!";
  }
});

verificarBtn.addEventListener("click", () => {
  const resposta = respostaEl.value.trim().toLowerCase();
  const correta = desafios[nivel].resposta;
  if (!resposta) return alert("Digite sua resposta!");
  
  if (resposta.includes(correta)) {
    feedbackEl.textContent = "✅ Resposta correta!";
    feedbackEl.classList.add("correta");
    pontos++;
    proximoBtn.style.display = "block";
  } else {
    feedbackEl.textContent = "❌ Resposta errada. Tente novamente!";
    feedbackEl.classList.add("errada");
  }
  pontuacaoEl.textContent = `Pontuação: ${pontos}`;
});

proximoBtn.addEventListener("click", () => {
  nivel++;
  if (nivel < desafios.length) {
    carregarNivel();
  } else {
    codigoEl.textContent = "// 🎉 Parabéns! Você concluiu todos os desafios!";
    nivelEl.textContent = "Fim do jogo!";
    entradaTesteEl.style.display = "none";
    respostaEl.style.display = "none";
    executarBtn.style.display = "none";
    verificarBtn.style.display = "none";
    proximoBtn.style.display = "none";
    feedbackEl.textContent = `Você acertou ${pontos} de ${desafios.length} desafios!`;
    feedbackEl.classList.add("correta");
  }
});

carregarNivel();
