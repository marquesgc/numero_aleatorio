let quantidadeChute = 1;
let listaDeNumeros = [];
let num =gerarNumeroAleatorio();
let palavra;
mensagemInicial()

function verificarChute(){
  let chute = document.querySelector('input').value;
   if(chute==num){
    palavra = quantidadeChute > 1? 'tentativas' : 'tentativa';
    exibirNaTela('h1','Acertou!');
    exibirNaTela('p',`Parabéns! Você venceu o jogo do número secreto em ${quantidadeChute} ${palavra} :)`);
    document.getElementById('reiniciar').removeAttribute('disabled');
   }else{
        if(chute> num){
          exibirNaTela('p','O chute é maior que o número secreto');
        }else{
          exibirNaTela('p','O chute é menor que o número secreto');
        }
     quantidadeChute++;
     limparArea();
   }
}

function mensagemInicial(){
  exibirNaTela('h1','Jogo número aleatorio');
  exibirNaTela('p','Chute um número de 1 até 10')
}
function gerarNumeroAleatorio(){
  let num = parseInt(Math.random() * 11);
  tamanholista = listaDeNumeros.length;
  if(tamanholista==10){
    listaDeNumeros = [];
  }
  if(listaDeNumeros.includes(num)){
    return gerarNumeroAleatorio();
  }else{
    listaDeNumeros.push(num);
  }
  return num;
 
}

function exibirNaTela(tag,texto){
  let campo = document.querySelector(tag);
  campo.innerText = texto;
  responsiveVoice.speak(texto)
}

function limparArea(){
  chute = document.querySelector('input');
  chute.value = '';
}

function novoJogo(){
  limparArea();
  mensagemInicial()
  num = gerarNumeroAleatorio();
  quantidadeChute = 1;
  document.getElementById('reiniciar').toggleAttribute('disabled');
}