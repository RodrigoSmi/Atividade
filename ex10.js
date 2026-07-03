biblioteca = {
    livros: [
        {titulo: "Quebrando cabeça nessa bomba",
            autor: "Rodrigo",
            ano: "2024"},

        {titulo: "Conseguindo essa bomba",
            autor: "Rodrigo",
            ano: "2025"},  

        {titulo: "Finalmente foi essa bomba",
            autor: "Rodrigo",
            ano: "20265"}
    ]
}
function escrever(biblioteca) {
    for(let livro of biblioteca.livros) {
        if(livro.ano > 2020) {
            console.log(livro.titulo)
        }
    }
}
escrever(biblioteca)