const axios = require("axios");

const data = axios.get("https://dummyjson.com/products");

function getProducts() {
  return data.then((response) => {
    return response.data.products;
  });
}

function getCategories() {
  return data.then((response) => {
    let categories = new Set(
      response.data.products.map((product) => product.category),
    );
    return Array.from(categories);
  });
}

//filter products by category
function filterByCategory(category) {
  return data.then((response) => {
    let products = response.data.products;
    let filteredProducts = products.filter(
      (product) => product.category === category,
    );
    return filteredProducts;
  });
}

module.exports = {
  getProducts,
  getCategories,
  filterByCategory,
};
