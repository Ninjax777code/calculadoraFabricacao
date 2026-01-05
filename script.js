function calcular() {
  const produto = document.getElementById("produto").value;
  const qtd = Number(document.getElementById("quantidade").value);
  const parceria = document.querySelector('input[name="parceria"]:checked').value;

  const itens = {
    corda: {
      nome: "Corda",
      materiais: {
        "Máquina de Costura": 1,
        "Pano": 5,
        "Linha": 5
      },
      preco: { sem: 6000, com: 3000 }
    },
    mochila: {
      nome: "Mochila",
      materiais: {
        "Máquina de Costura": 1,
        "Pano": 3,
        "Linha": 3
      },
      preco: { sem: 6000, com: 3000 }
    },
    colete: {
      nome: "Colete",
      materiais: {
        "Máquina de Costura": 1,
        "Pano": 7,
        "Linha": 7,
        "Aço": 2
      },
      preco: { sem: 15000, com: 10000 }
    },
    capuz: {
      nome: "Capuz",
      materiais: {
        "Máquina de Costura": 1,
        "Pano": 10,
        "Linha": 10
      },
      preco: { sem: 12000, com: 8000 }
    },
    algema: {
      nome: "Algema",
      materiais: {
        "Aço": 1,
        "Alicate": 2
      },
      preco: { sem: 12000, com: 8000 }
    },
    usb: {
      nome: "USB Hacker",
      materiais: {
        "Placa Eletrônica": 3,
        "Plástico": 3,
        "Solda": 3,
        "Cabo": 3
      },
      preco: { sem: 20000, com: 15000 }
    },
    c4: {
      nome: "C4",
      materiais: {
        "Fita": 1,
        "Cabo": 3,
        "Pano": 10,
        "Placa Eletrônica": 5
      },
      preco: { sem: 20000, com: 15000 }
    },
    ticket: {
      nome: "Ticket",
      materiais: {
        "Papel": 5,
        "Cola": 4
      },
      preco: { sem: 12000, com: 8000 }
    },
    bolsa: {
      nome: "Bolsa de Saque",
      materiais: {
        "Couro": 25,
        "Zíper": 10
      },
      preco: { sem: 15000, com: 10000 }
    }
  };

  const item = itens[produto];
  let materiaisHTML = "";

  for (let mat in item.materiais) {
    materiaisHTML += `<p>${mat}: ${item.materiais[mat] * qtd}</p>`;
  }

  const precoUnit = item.preco[parceria];
  const total = precoUnit * qtd;
  const vendedor = total * 0.7;
  const painel = total * 0.3;

  document.getElementById("resultado").innerHTML = `
    <h3>Item selecionado: ${item.nome}</h3>
    <p><strong>Quantidade:</strong> ${qtd}</p>

    <h4>Materiais Necessários</h4>
    <p>Para fabricar ${qtd} unidades de ${item.nome}:</p>
    ${materiaisHTML}

    <h4>Venda</h4>
    <p>Preço unitário: R$ ${precoUnit.toLocaleString()}</p>
    <p>Total da venda: R$ ${total.toLocaleString()}</p>

    <h4>Divisão dos Lucros</h4>
    <p>70% (Vendedor): R$ ${vendedor.toLocaleString()}</p>
    <p>30% (Painel): R$ ${painel.toLocaleString()}</p>
  `;
}
