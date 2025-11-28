// Using ES6 let/const
let products = [];
const productList = document.getElementById("productList");

// Fetching JSON data
fetch("products.json")
  .then(res => res.json())
  .then(data => {
    products = data;
    renderProducts(products);
  });

// ES6 Arrow Function + Template Literals
const renderProducts = (items) => {
  productList.innerHTML = items
    .map(({ name, price }) => `
      <p><strong>${name}</strong> — $${price}</p>
    `)
    .join("");
};

// Sort Data (ES6)
const sortByPrice = () => {
  const sorted = [...products].sort((a, b) => a.price - b.price);
  renderProducts(sorted);
};

// Filter Data (ES6)
const filterCheap = () => {
  const filtered = products.filter(item => item.price < 50);
  renderProducts(filtered);
};


