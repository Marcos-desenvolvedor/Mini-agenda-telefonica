import promptSync from "prompt-sync";
const prompt = promptSync();

let Contatos = [
  {
    contato: "Pai",
    DDD: "34",
    telefone: "997702750",
  },
];

function isStringNumeric(str) {
  return typeof str === "string" && !isNaN(str) && isFinite(str);
}

function AdicionarContato() {
  let nome = prompt("NOME: ");

  while (nome === "") {
    console.log("NOME DO CONTATO NÃO PODE ESTAR VAZIO, DIGITE NOVAMENTE!");
    nome = prompt("NOME: ");
  }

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
  }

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

function EditarNumero() {
  const ContatoBuscado = BuscarPorNome();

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

  ContatoBuscado.DDD = NovoDD;
  ContatoBuscado.telefone = NovoNumero;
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
