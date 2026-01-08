import promptSync from "prompt-sync";
const prompt = promptSync();

let Contatos = [];

function isStringNumeric(str) {
  return typeof str === "string" && !isNaN(str) && isFinite(str);
}

function AdicionarNome() {
  let nome = prompt("NOME: ");

  while (nome === "") {
    console.log("NOME DO CONTATO NÃO PODE ESTAR VAZIO, DIGITE NOVAMENTE!");
    nome = prompt("NOME: ");
  }

  return nome;
}

function AdicionarDDD() {
  let ddd = prompt("DDD: ");

  while (true) {
    if (ddd.length != 2) {
      console.log("DIGITE UM DDD VÁLIDO");
      ddd = prompt("DDD: ");
    } else {
      if (isStringNumeric(ddd)) {
        break;
      } else {
        console.log("DIGITE UM DDD VÁLIDO");
        ddd = prompt("DDD: ");
      }
    }
  }

  return ddd;
}

function AdicionarNumero() {
  let numero = prompt("NÚMERO: ");

  while (true) {
    if (numero.length != 9) {
      console.log("DIGITE UM NÚMERO VÁLIDO");
      numero = prompt("NÚMERO: ");
    } else {
      if (isStringNumeric(numero)) {
        break;
      } else {
        console.log("DIGITE UM NÚMERO VÁLIDO");
        numero = prompt("NÚMERO: ");
      }
    }
    return numero;
  }
}

function AdicionarContato() {
  const nome = AdicionarNome();
  const ddd = AdicionarDDD();
  const numero = AdicionarNumero();

  Contatos.push({
    contato: nome,
    DDD: ddd,
    telefone: numero,
  });
}

function BuscarPorNome() {
  let BuscarNome = prompt("NOME: ");

  let NomeExiste = Contatos.find((c) =>
    c.contato.toLowerCase().includes(BuscarNome.toLowerCase())
  );

  while (!NomeExiste) {
    console.log(
      `${BuscarNome} NÃO EXISTE NA LISTA DE CONTATOS, DIGITE NOVAMENTE`
    );
    BuscarNome = prompt("NOME: ");
    NomeExiste = Contatos.find((c) =>
      c.contato.toLowerCase().includes(BuscarNome.toLowerCase())
    );
  }
  console.log(NomeExiste);
  return NomeExiste;
}

function EditarNome() {
  const ContatoBuscado = BuscarPorNome();

  let NovoNome = prompt("NOVO NOME: ");

  while (NovoNome === "") {
    console.log("NOME INVÁLIDO, DIGITE NOVAMENTE");
    NovoNome = prompt("NOVO NOME: ");
  }

  ContatoBuscado.contato = NovoNome;
}

function NovoDD() {
  let NovoDD = prompt("NOVO DD: ");

  while (true) {
    if (NovoDD.length != 2) {
      console.log("DD INVÁLIDO, DIGITE NOVAMENTE");
      NovoDD = prompt("NOVO DD: ");
    } else {
      if (isStringNumeric(NovoDD)) {
        break;
      } else {
        console.log("DD INVÁLIDO, DIGITE NOVAMENTE");
        NovoDD = prompt("NOVO DD: ");
      }
    }
  }
  return NovoDD;
}

function NovoNumero() {
  let NovoNumero = prompt("NOVO NÚMERO: ");

  while (true) {
    if (NovoNumero.length != 9) {
      console.log("NÚMERO INVÁLIDO, DIGITE NOVAMENTE");
      NovoNumero = prompt("NOVO NÚMERO: ");
    } else {
      if (isStringNumeric(NovoNumero)) {
        break;
      } else {
        console.log("NÚMERO INVÁLIDO, DIGITE NOVAMENTE");
        NovoNumero = prompt("NOVO NÚMERO: ");
      }
    }
  }
  return NovoNumero;
}

function EditarNumero() {
  const ContatoBuscado = BuscarPorNome();

  const novoDD = NovoDD();

  const novoNumero = NovoNumero();

  ContatoBuscado.DDD = novoDD;
  ContatoBuscado.telefone = novoNumero;
}

function EditarContato() {
  console.log(" 1 - EDITAR NOME");
  console.log(" 2 - EDITAR NÚMERO");

  const opcao = prompt("OPÇÃO: ");

  while (true) {
    switch (opcao) {
      case "1":
        EditarNome();
        return;

      case "2":
        EditarNumero();
        return;

      case "3":
        console.log("SAINDO");
        break;

      default:
        console.log("OPÇÃO INVÁLIDA, DIGITE OUTRA");
        return;
    }
  }
}

function MostarContatos() {
  console.log(Contatos);
}

function main() {
  while (true) {
    console.log(" 1 - ADICIONAR CONTATO");
    console.log(" 2 - BUSCAR POR NOME");
    console.log(" 3 - EDITAR CONTATO");
    console.log(" 4 - MOSTAR LISTA DE CONTATOS ");
    console.log(" 5 - SAIR ");

    const opcao = prompt("OPÇÃO: ");

    switch (opcao) {
      case "1":
        AdicionarContato();
        break;

      case "2":
        BuscarPorNome();
        break;

      case "3":
        EditarContato();
        break;
      case "4":
        MostarContatos();
        break;

      case "5":
        console.log("SAINDO");
        return;

      default:
        console.log("OPÇÃO INVÁLIDA");
        break;
    }
  }
}

main();
