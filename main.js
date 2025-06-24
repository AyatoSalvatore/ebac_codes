function Roupa(marca, tamanho){
    this.marca = marca;
    this.tamanho = tamanho;
}

function Camisa(marca, tamanho, cor, valor){
    Roupa.call(this, marca, tamanho);
    this.cor = cor;
    this.valor = valor;
}

function Calça(marca, tamanho, cor, valor){
    Roupa.call(this, marca, tamanho);
    this.cor = cor;
    this.valor = valor;
}

function Bermuda(marca, tamanho, cor, valor){
    Roupa.call(this, marca, tamanho);
    this.cor = cor;
    this.valor = valor;
}

const camisa1 = new Camisa("Lacoste","P", "Preta", 59.90);
const calça1 = new Calça("Adidas", "M", "Branca", 449.99);
const bermuda1 = new Bermuda("Blue Steel", "42", "Azul Escuro", 65,90);

console.log(camisa1);
console.log(calça1);
console.log(bermuda1);