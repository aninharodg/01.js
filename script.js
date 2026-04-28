function caixinha (){
    alert("Olá mundo!");
} //1


let nome = "Ana Rita";
alert(nome); //2


let numero1 = 13;
let numero2= 1;
alert(numero1+numero2); //3

function text(){
   let text = document.getElementById("texto").textContent = "Alterou!";  
}//4

function mudarcor(){
    document.getElementById("caixa").style.background = "blue"; 
} //5


function clicou(){
   document.getElementById("btn2").textContent = "Você clicou!";
}//6

function limpe(){
    document.getElementById("btn3").textContent = "";
}//7

function funcao()
{
    let par = document.getElementById("paragrafo2");
    let cxs = document.getElementById("caixa2");
    let escrita = par.textContent;
    cxs.value = escrita;
}//8

function soma(){
    let num1 = document.getElementById("num1").value; 
    let num2 = document.getElementById("num2").value;

    let resultado = Number(num1) + Number(num2);
    let local = document.getElementById("resultado");
    local.textContent = resultado;
}//9

function mudarfundo(){
    document.body.style.backgroundColor = "pink";
}//10

function aumentar(){
    document.getElementById("fonte").style.fontSize = "30px";
}//11

function troquecor(){
    document.getElementById("cor").style.color = "blue";
}//12


function conteudo(){
    const elem1 = document.getElementById("elemento1");
    const elem2 = document.getElementById("elemento2");

    elem1.innerText = "Tec"
    elem2.innerText = "Senac"
}//13

function mude(){
    const e1 = document.getElementById("el1");
    const e2 = document.getElementById("el2");
    const e3 = document.getElementById("el3");

    el1.innerText = "Samsung"
    el2.innerText = "Xiaomi"
    el3.innerText = "Apple"
}//14

function mudar(){
    const m = document.getElementById("muda");

    muda.innerText = "Inteligência Artificial";
    muda.style.background = "white";
    muda.style.fontSize = "30px";
}//15 


function valor()
{
    let coisa = document.getElementById("camponumero").value;
    let mudar1 = document.getElementById("muda");
    let mudar2 = document.getElementById("elemento1");
    mudar1.textContent = coisa;
    mudar2.textContent = coisa;
}//16


function mudetexto() {
    document.getElementById("textocor").textContent = ("Senac em Minas");
}//17 - 1 

function mudecor(){
    document.getElementById("textocor").style.color = "red";
}//17 - 2 

function mudetamanho(){
    document.getElementById("textocor").style.fontSize = "50px";
}//17 - 3 


function mudeosdois(){
    document.getElementById("div1").style.color = "red";
    document.getElementById("div2").style.background = "red";
}//18


function textonovo(){
    let v1 = document.getElementById("valormude").value;
    let p = document.getElementById("meuparagrafo");

    p.innerText = v1;
    p.style.color = "red";
}//19


function somanovo(){
    let numeroa = Number(document.getElementById("valora").value);
    let numerob = Number(document.getElementById("valorb").value);
    let resp = document.getElementById("resposta");

    resp.innerText = numeroa + numerob;
}

function limparnovo(){
    let resp = document.getElementById("resposta");
    resp.innerText = "";
}

function altereelementos(){
    let fraseasermudada = document.getElementById("frasee");
    fraseasermudada.style.fontSize = "30px";
    fraseasermudada.style.color = "red";
    fraseasermudada.style.background = "blue"
    fraseasermudada.style.borderRadius = "15px"
}



