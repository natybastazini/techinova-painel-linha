const TABELA = document.querySelector("#sensores tbody");
const LISTA_ALERTAS = document.querySelector("#lista-alertas");
const LIMITE_CRITICO = 80;

async function carregarSensores() {
  const resposta = await fetch("dados/sensores.json");
  const sensores = await resposta.json();
  sensores.forEach(desenharLinha);
}

function converterTemperatura(leitura) {
  return (leitura * 9) / 5 + 32;
}

function verificarAlerta(sensor, celsius) {
  if (celsius > LIMITE_CRITICO) {
    criarAlerta(sensor, celsius);
  }
}

function criarAlerta(sensor, celsius) {
  const li = document.createElement("li");
  li.textContent = sensor.codigo + ": temperatura critica (" + celsius + " C)";
  LISTA_ALERTAS.appendChild(li);
}

function desenharLinha(sensor) {
  const celsius = converterTemperatura(sensor.valor).toFixed(1);
  verificarAlerta(sensor, celsius);
  const tr = document.createElement("tr");
  tr.innerHTML =
    "<td>" +
    sensor.codigo +
    "</td>" +
    "<td>" +
    sensor.descricao +
    "</td>" +
    "<td>" +
    celsius +
    " C</td>" +
    "<td>ok</td>";
  TABELA.appendChild(tr);
}

function marcarAtualizacao() {
  document.querySelector("#atualizado").textContent = new Date().toLocaleString(
    "pt-BR",
  );
}

carregarSensores();
marcarAtualizacao();
