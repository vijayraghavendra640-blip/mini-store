const products = [
  { name: "Canvas Tote", price: 499 },
  { name: "Steel Bottle", price: 699 },
  { name: "Desk Plant", price: 299 }
];

const productList = document.querySelector("#product-list");

productList.innerHTML = products.map((product) => `
  <article class="product">
    <h3>${product.name}</h3>
    <p>₹${product.price}</p>
  </article>
`).join("");