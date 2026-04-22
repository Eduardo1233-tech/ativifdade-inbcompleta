/*  COPIE E COLE ESTE ENUNCIADO NO VSCODE! (arquivo .js)
Prova prática de recuperação do nivelamento (AV1) + prova (AV2).
Pode consultar o seu GitHub ou o do professor: https://github.com/profpatrickoli
Cópia de outros colegas ou uso de outros sites na internet (Google, IA, etc) = zero na recuperação! */

//variáveis

const nome = "Eduardo"
const série = "3º ano"
const turma =  "DSC"
const altura = "1.74"

console.log ("Meu nome é", nome, "Minha série é", série, "Minha turma é", turma, "Minha altura é", altura)


const Altura = 1.74
if (Altura > 1.73) {
    console.log("Você é menor que eu professor Patrick, Pois eu tenho 1.74 de altura!!!")
} else {
   
}


//lista de esportes que eu gosto

const esportes = [ 
    "Futebol",
    "Volei",
    "Tenis de Mesa",
   
]

const Esportes  =  ["Futebol", "Volei", "Tenis de Mesa"]
function mostrarEsportes(){
    contador = 0
    while(contador < esportes.length){
        console.log(esportes[contador])
        contador++
    }
}
mostrarEsportes()


console.log 