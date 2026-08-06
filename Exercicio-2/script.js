class Veiculo {
  #diaria 
  constructor (marca,modelo,diaria){
    this.marca = marca ;
    this.modelo = modelo;
    this.#diaria = diaria;
  }
 descricao(){
  console.log(`a marca deste carro e ${this.marca} e o modelo é ${this.modelo}`)
 }
calcularAluguel(dias){
return this.#diaria * dias; 
}
getDiaria(){
  return this.#diaria;
}

}
class Carro extends Veiculo {
  constructor(marca,modelo,diaria,portas){
    super(marca,modelo,diaria)
    this.portas = portas;
  }
  descricao(){
    console.log(`este ${this.modelo} da marca ${this.marca} tem ${this.portas} portas`)
  }
  calcularAluguel(dias) {
   return this.getDiaria() * dias + 20;
  }
}

class Moto extends Veiculo{
  constructor(marca,modelo,diaria,cilindradas){
    super(marca,modelo,diaria);
    this.cilindradas = cilindradas;
  }
  descricao(){
    console.log(`esta ${this.modelo} da marca ${this.marca} tem ${this.cilindradas} cilindradas `)
  }
  calcularAluguel(dias) {
   return this.getDiaria() * dias * 0.9;
  }
}
class Locadora {
  constructor(){
    this.veiculos = [];
  }
  adicionarVeiculos(veiculos){
    this.veiculos.push(veiculos);//adiciona o veiculo no array 
  }
  listarVeiculos(){
    for (const veiculos of this.veiculos) {
    veiculos.descricao();
    }
  }
  calcularTotal(dias){
    let total = 0;
    for (const veiculos of this.veiculos) {
     total += veiculos.calcularAluguel(dias);    
    }
     return total; 
  }
  removerVeiculo(modelo){
  const posicao = this.veiculos.findIndex(veiculo => veiculo.modelo === modelo);
  this.veiculos.splice(posicao, 1 )
  }
}
const moto1 = new Moto("Honda","CG160",50,160)

const carro1 = new Carro("Honda","NSX",100,2)

const minhaLocadora = new Locadora();
minhaLocadora.adicionarVeiculos(carro1);
minhaLocadora.adicionarVeiculos(moto1);

minhaLocadora.listarVeiculos()
console.log(moto1.calcularAluguel(3));
console.log(carro1.calcularAluguel(3));
console.log(minhaLocadora.calcularTotal(3));
minhaLocadora.removerVeiculo("NSX"); 
minhaLocadora.listarVeiculos(); 
