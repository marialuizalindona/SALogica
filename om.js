function calcular(operacao) {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let resultado;
  
    switch (operacao) {
      case '+':
        resultado = num1 + num2;
        break;
      case '-':
        resultado = num1 - num2;
        break;
      case '*':
        resultado = num1 * num2;
        break;
      case '/':
        resultado = num2 !== 0 ? num1 / num2 : "Erro: divisão por zero";
        break;
      case '%':
        resultado = num1 % num2;
        break;
      default:
        resultado = "Operação inválida";
    }
  
    document.getElementById("resultado").innerText = resultado;
  }