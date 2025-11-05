const listaDePizzas = [
{
"id": 1,
"nome": "Margherita Clássica",
"ingredientes": "Molho de tomate, mussarela fresca, manjericão e azeite.",
"preco": "R$ 45,00",
"imagem": "margherita.jpg"
},
{
"id": 2,
"nome": "Calabresa Picante",
"ingredientes": "Molho de tomate, mussarela, calabresa, pimenta e cebola roxa.",
"preco": "R$ 48,00",
"imagem": "calabresa.avif"

},
{
"id": 3,
"nome": "Quatro Queijos",
"ingredientes": "Molho de tomate, mussarela, provolone, parmesão e gorgonzola.",
"preco": "R$ 52,00",
"imagem": "Pizza-4-queijos.jpg"
},
{
"id": 4,
"nome": "Frango com Catupiry",
"ingredientes": "Molho de tomate, mussarela, frango desfiado e catupiry original.",
"preco": "R$ 50,00",
"imagem": "frango_catupiry.jpg"
},
{
"id": 5,
"nome": "Portuguesa Completa",
"ingredientes": "Molho, mussarela, presunto, ovo, cebola, pimentão e azeitonas.",
"preco": "R$ 53,00",
"imagem": "portuguesa.jpg"
},
{
"id": 6,
"nome": "Vegana (Nova!)",
"ingredientes": "Molho de tomate, queijo vegano, brócolis, milho, ervilha e pimentão.",
"preco": "R$ 55,00",
"imagem": "vegana.jpg"
}
];

// ==============================
const menu = document.getElementById("pizza-menu");

    listaDePizzas.forEach(pizza => {
      menu.innerHTML += `
        <div class="col-lg-4 col-md-6 col-sm-12 mb-4">
          <div class="card h-100 ">
            <img src="Imagens_Pizzas/${pizza.imagem}" class="card-img-top" alt="${pizza.nome} width="300" height="200">
            <div class="card-body">
              <h5 class="card-title">${pizza.nome}</h5>
              <p class="card-text">${pizza.ingredientes}</p>
              <p class="text-success fw-bold">${pizza.preco}</p>
            </div>
          </div>
        </div>
      `;
    });
