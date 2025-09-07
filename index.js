// informar se uma pessoa 
// maior de 18 pode entrar na festa:

const idade = 20;
const liberado = true;
if(idade >=18 && liberado) {
    console.log('Você pode entrar');
} else {
    console.log('Você não possui idade suficiente');
}

// informar como está na rua conforme a temperatura introduzida
const temperatura = 23;
if(temperatura < 15){
    console.log('está frio')
} else if(temperatura >= 15 && temperatura <= 25) {
    console.log('está agradável')
} else {
    console.log('está quente')
}

//dizer qual faixa etaria pertence uma pessoa:
const faixaEtaria = 16;
if(faixaEtaria < 12){
    console.log('Infantil')
} else if(faixaEtaria >= 15 && faixaEtaria <= 18) {
    console.log('Juvenil')
} else {
    console.log('Adulto')
}
// horario de funcionamento de uma loja 
// nos dias correspondentes:
const DOMINGO = 0;
const SEGUNDA = 1;
const TERCA   = 2;
const QUARTA  = 3;
const QUINTA  = 4;
const SEXTA   = 5;
const SABADO  = 6;

const msgSemana = 'Atendemos hoje das 9h às 18h';
const msgFim    = 'Atendemos hoje das 10h às 14h';

const dia = 2;

switch (dia) {
  case SEGUNDA:
  case TERCA:
  case QUARTA:
  case QUINTA:
  case SEXTA:
    console.log(msgSemana);
    break;

  case SABADO:
  case DOMINGO:
    console.log(msgFim);
    break;

  default:
    console.log('Dia inválido.');
}

//autenticacao de usuario, se for admin exibir login bem sucedido, do contrario, erro

const usuario = "admin";
const mensagem = (usuario === 'admin') ? 'login bem-sucedido!' : 'usuario invalido';
console.log(mensagem);

//frutas compativeis para um suco, só vale laranja e abacaxi, o restante precisa dar erro

const laranja = true;
const abacaxi = true;
const fruta = "maçã";
if(fruta === laranja || fruta === abacaxi ) {
    console.log("Fruta compatível");
} else{
    console.log("Essa fruta não é compatível");
}

// Imagine que você está desenvolvendo um site de compras. A pessoa só pode finalizar a compra se o carrinho não estiver vazio.
//Crie um programa que, com base na variável carrinhoVazio (booleana), verifique se a compra pode ser finalizada.
//  Se o carrinho não estiver vazio, mostre: "Compra finalizada com sucesso!". 
// Caso contrário, exiba: "Não é possível finalizar a compra: carrinho vazio."
const carrinhoVazio = true;
if (!carrinhoVazio) {
  console.log("Compra finalizada com sucesso!");
} else {
  console.log("Não é possível finalizar a compra: carrinho vazio.");
}

//informar o status do pagamento mediante info fornecida

const statusPagamento = "aprovado";
switch(statusPagamento){
    case "recusado":
        console.log("Pagamento recusado");
        break;
    case "pendente":
        console.log("Pagamento pendente");
        break;
    case "aprovado":
        console.log("Pagamento aprovado");
        break;
    default:
        console.log("Status desconhecido");
}

//o personagem so pode passar para o proximo nivel com pelo menos uma vida restante e no minimo 50 pontos, do contrario, não pode avançar

const pontos = 60;
const vidas = 1;
if(pontos >= 50 && vidas >= 1){
    console.log("Você pode passar para o próximo nível");
} else {
    console.log("Você ainda não pode passar para o próximo nível");
}

//informar o estado da bateria mediante a porcentagem informada

const bateria = "28";
if(bateria <= 20){
    console.log("Bateria em nível crítico")
}else if(bateria > 20 && bateria < 80){
    console.log("A carga da bateria está moderada")
}else{
    console.log("Bateria cheia")
}
