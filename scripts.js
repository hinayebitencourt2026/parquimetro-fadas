class RegraDeTempo {
  constructor(valorMinimo, minutosPermitidos, descricao) {
    this.valorMinimo = valorMinimo;
    this.minutosPermitidos = minutosPermitidos;
    this.descricao = descricao;
  }
}

class Parquimetro {
  constructor() {
    this.regras = [
      new RegraDeTempo(4.00, 120, "2 horas de sombra sob a cogumelo-torre"),
      new RegraDeTempo(3.00, 60, "1 hora pastando luz de vaga-lume"),
      new RegraDeTempo(2.00, 30, "30 minutos de descanso élfico"),
      new RegraDeTempo(1.00, 15, "15 minutinhos de chá com as fadas"),
    ];

    this.valorMinimoAceito = 1.00;
    this.historico = [];
  }

  buscarRegra(valor) {
    return this.regras.find((regra) => valor >= regra.valorMinimo) || null;
  }

  consultar(valorPago) {
    const valor = Number(valorPago);

    if (isNaN(valor) || valor <= 0) {
      return {
        sucesso: false,
        mensagem: "As fadas não entenderam esse valor. Tente de novo com um número, por favor.",
      };
    }

    if (valor < this.valorMinimoAceito) {
      return {
        sucesso: false,
        mensagem: `Valor insuficiente. O portal só abre a partir de R$ ${this.valorMinimoAceito.toFixed(2)}.`,
      };
    }

    const regra = this.buscarRegra(valor);
    const troco = Number((valor - regra.valorMinimo).toFixed(2));

    const consulta = {
      sucesso: true,
      valorPago: valor,
      tempoPermitido: regra.minutosPermitidos,
      descricao: regra.descricao,
      troco: troco,
      data: new Date(),
    };

    this.historico.push(consulta);
    return consulta;
  }
}

const parquimetroDoBosque = new Parquimetro();

const formulario = document.getElementById("formParquimetro");
const campoValor = document.getElementById("valorPago");
const caixaResultado = document.getElementById("resultado");
const pontoLuz = document.getElementById("pontoLuz");

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatarTempo(minutos) {
  if (minutos < 60) {
    return `${minutos} minutos`;
  }
  const horas = minutos / 60;
  return horas === 1 ? "1 hora" : `${horas} horas`;
}

function mostrarResultado(consulta) {
  if (!consulta.sucesso) {
    caixaResultado.className = "resultado aviso";
    caixaResultado.textContent = consulta.mensagem;
    return;
  }

  const linhaTroco = consulta.troco > 0
    ? `<br>Troco em pozinho de luz: <strong>${formatarMoeda(consulta.troco)}</strong>`
    : "<br>Valor certinho, sem troco desta vez.";

  caixaResultado.className = "resultado sucesso";
  caixaResultado.innerHTML = `
    Sua carruagem pode ficar <strong>${formatarTempo(consulta.tempoPermitido)}</strong>.
    <br>${consulta.descricao}.
    ${linhaTroco}
  `;

  if (pontoLuz) {
    pontoLuz.style.animation = "none";
    void pontoLuz.offsetWidth;
    pontoLuz.style.animation = "";
  }
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const resultado = parquimetroDoBosque.consultar(campoValor.value);
  mostrarResultado(resultado);
});
