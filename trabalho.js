// Animação simples de entrada dos cards
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".cardbege, .cardverde");

  cards.forEach((card, index) => {
    card.style.opacity = 0;
    card.style.transform = "translateY(30px)";
    setTimeout(() => {
      card.style.transition = "all 0.6s ease";
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    }, 200 * index);
  });

  // Iniciar quiz na carga da página
  mostrarPergunta();
});

// Função da calculadora/simulação do impacto do óleo
function simularImpacto() {
  const litros = document.getElementById("litros").value.trim();

  if (litros !== "" && !isNaN(litros) && litros > 0) {
    const moradores = litros * 2; // ajuste o fator conforme o projeto
    document.getElementById("resultado").innerText =
      `Com ${litros} litro(s) de óleo, é possível atender ${moradores} moradores.`;
  } else {
    document.getElementById("resultado").innerText = "Por favor, insira um valor válido.";
  }
}

/* ======================
  Parte do Quiz
======================== */

const quizPerguntas = [
  {
    pergunta: "1. Qual o impacto de jogar óleo de cozinha na pia?",
    opcoes: ["Ajuda no encanamento", "Polui rios e mares", "Evapora rapidamente"],
    correta: 1
  },
  {
    pergunta: "2. Quantos litros de água 1 litro de óleo pode poluir?",
    opcoes: ["100 litros", "1.000 litros", "20.000 litros"],
    correta: 2
  },
  {
    pergunta: "3. O que é economia circular?",
    opcoes: ["Economizar dinheiro", "Reutilizar, reciclar e reduzir", "Importar produtos"],
    correta: 1
  },
  {
    pergunta: "4. Como reutilizar o óleo de cozinha usado?",
    opcoes: ["Lavar com água", "Jogar na terra", "Fazer sabão caseiro"],
    correta: 2
  },
  {
    pergunta: "5. Qual desses materiais é reciclável?",
    opcoes: ["Vidro", "Alimento", "Bituca de cigarro"],
    correta: 0
  },
  {
    pergunta: "6. O que NÃO deve ser jogado no lixo reciclável?",
    opcoes: ["Caixa de papelão", "Papel higiênico usado", "Garrafa PET"],
    correta: 1
  },
  {
    pergunta: "7. O que significa sustentabilidade?",
    opcoes: ["Crescimento rápido", "Uso consciente dos recursos", "Progresso sem limites"],
    correta: 1
  },
  {
    pergunta: "8. Qual é o tempo de decomposição do óleo no ambiente?",
    opcoes: ["1 ano", "50 anos", "Tempo indeterminado"],
    correta: 2
  },
  {
    pergunta: "9. O que é biodiesel?",
    opcoes: ["Combustível fóssil", "Combustível feito de plantas e óleos", "Gás venenoso"],
    correta: 1
  },
  {
    pergunta: "10. Qual o destino ideal para o óleo usado?",
    opcoes: ["Lixeira comum", "Ralo da pia", "Ponto de coleta"],
    correta: 2
  }
];

let indiceAtual = 0;
let pontuacao = 0;

// Exibe a pergunta e as opções na tela
function mostrarPergunta() {
  const perguntaObj = quizPerguntas[indiceAtual];
  document.getElementById("pergunta").innerText = perguntaObj.pergunta;

  const opcoesDiv = document.getElementById("opcoes");
  opcoesDiv.innerHTML = "";

  perguntaObj.opcoes.forEach((opcao, index) => {
    const botao = document.createElement("button");
    botao.innerText = opcao;
    botao.onclick = () => verificarResposta(index);
    opcoesDiv.appendChild(botao);
  });

  document.getElementById("proximoBtn").style.display = "none";
  document.getElementById("resultadoQuiz").innerText = "";
}

// Verifica se a resposta escolhida está correta e atualiza o placar
function verificarResposta(indiceSelecionado) {
  const correta = quizPerguntas[indiceAtual].correta;
  const resultadoDiv = document.getElementById("resultadoQuiz");

  if (indiceSelecionado === correta) {
    pontuacao++;
    resultadoDiv.innerText = "✅ Resposta correta!";
  } else {
    resultadoDiv.innerText = "❌ Resposta incorreta.";
  }

  document.getElementById("proximoBtn").style.display = "inline-block";

  // Desabilita os botões após a escolha
  const botoes = document.querySelectorAll("#opcoes button");
  botoes.forEach(btn => btn.disabled = true);
}

// Avança para a próxima pergunta ou exibe o resultado final
document.getElementById("proximoBtn").addEventListener("click", () => {
  indiceAtual++;
  if (indiceAtual < quizPerguntas.length) {
    mostrarPergunta();
  } else {
    mostrarResultadoFinal();
  }
});

// Exibe a mensagem final com a pontuação e o feedback balanceado
function mostrarResultadoFinal() {
  document.getElementById("pergunta").innerText = "";
  document.getElementById("opcoes").innerHTML = "";
  document.getElementById("proximoBtn").style.display = "none";

  const total = quizPerguntas.length;
  document.getElementById("resultadoQuiz").innerText = 
    `🎉 Parabéns! Você acertou ${pontuacao} de ${total} perguntas.`;

  mostrarMensagemBalanceada(pontuacao, total);
}

// Função que exibe mensagem balanceada conforme a pontuação
function mostrarMensagemBalanceada(pontuacao, total) {
  const resultadoBalanceado = document.getElementById("resultadoBalanceado");
  let mensagem = "";

  const porcentagem = (pontuacao / total) * 100;

  if (porcentagem < 40) {
    mensagem = "Que pena! Você ainda está no início da sua jornada sustentável, continue buscando bons hábitos para a natureza.";
  } else if (porcentagem < 70) {
    mensagem = "Bom trabalho! Você está no caminho certo.";
  } else {
    mensagem = "Excelente! Você domina o assunto sobre sustentabilidade, um verdadeiro consumidor consciente.";
  }

  resultadoBalanceado.innerText = mensagem;
}
