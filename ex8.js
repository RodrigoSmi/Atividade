const produto = {
    nome: "Mp3",
    preco: 3500,
    estoque: 2
}

console.log("nome" in produto)
delete(produto.estoque)
console.log(produto.hasOwnProperty("estoque"))
