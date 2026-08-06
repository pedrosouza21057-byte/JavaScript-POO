class Funcionario {
  #salario
  constructor (nome,cargo,salario){
    this.nome = nome
    this.cargo = cargo
    this.#salario = salario
  }
  apresentar(){
    console.log( ` eu sou o ${this.nome}`);
  }
  calcularBonus(){
    return this.#salario * 0.1;
  }
  verSalario(){
    return this.#salario;
  }
  aumentarSalario(valor){
    this.#salario += valor; 
  }
}
class Desenvolvedor extends Funcionario{
  constructor (nome,cargo,salario,linguagem){
    super(nome,cargo,salario);
    this.linguagem = linguagem;
  } 
   calcularBonus(){
    return this.verSalario() * 0.20;
  }
}
class Designer extends Funcionario{
  constructor (nome,cargo,salario,ferramenta){
    super (nome,cargo,salario);
    this.ferramenta = ferramenta;
  }
  calcularBonus(){
    return this.verSalario() * 0.10;
  }
}
const Designer1 = new Designer("eduarda", "Senior", 3500, "Figma")
Designer1.apresentar();
console.log(Designer1.verSalario());
console.log(Designer1.calcularBonus());

const Desenvolvedor1 = new Desenvolvedor("eduardo", "Junior", 4500, "Java")
Desenvolvedor1.apresentar();
console.log(Desenvolvedor1.verSalario());
console.log(Desenvolvedor1.calcularBonus());