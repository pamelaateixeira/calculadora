import { create, all } from "mathjs";
import * as readline from "readline";

const math = create(all);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function perguntar(pergunta: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(pergunta, resolve);
  });
}

async function main(): Promise<void> {
  console.log("=== CALCULADORA MATEMÁTICA ===");

  const primeiroTexto = await perguntar("Digite o primeiro número: ");
  const segundoTexto = await perguntar("Digite o segundo número: ");

  const primeiroNumero = Number(primeiroTexto);
  const segundoNumero = Number(segundoTexto);

  if (isNaN(primeiroNumero) || isNaN(segundoNumero)) {
    console.log("Erro: digite apenas números.");
    rl.close();
    return;
  }

  console.log("\nEscolha uma operação:");
  console.log("1 - Soma");
  console.log("2 - Subtração");
  console.log("3 - Multiplicação");
  console.log("4 - Divisão");

  const opcao = await perguntar("Digite a opção: ");

  let resultado: number;

  try {
    switch (opcao) {
      case "1":
        resultado = math.add(primeiroNumero, segundoNumero) as number;
        break;

      case "2":
        resultado = math.subtract(primeiroNumero, segundoNumero) as number;
        break;

      case "3":
        resultado = math.multiply(primeiroNumero, segundoNumero) as number;
        break;

      case "4":
        if (segundoNumero === 0) {
          console.log("Erro: não é possível dividir por zero.");
          rl.close();
          return;
        }

        resultado = math.divide(primeiroNumero, segundoNumero) as number;
        break;

      default:
        console.log("Erro: opção inválida.");
        rl.close();
        return;
    }

    console.log(`Resultado: ${resultado}`);
  } catch (erro) {
    console.log("Erro ao realizar a operação.");
  }

  rl.close();
}

main();