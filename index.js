const products = ["Samsung S20", "iphone 16", "xiaomi 12", "samsung s10", "iphone 14"];
const prices = [1000, 2000, 3000, 4000, 5000];
const stocks = [10, 20, 30, 40, 50];

let showProducts = () => {
  console.clear();
  
    products.forEach((el, index) => {
    console.log(
      index +
        1 +
        " - Product Name: " +
        el +
        " => Price: " +
        prices[index] +
        " $ => Stock: " +
        stocks[index] +
        " pcs"
    );
  });
};


let addProduct = () => {
    let productName = prompt("Please add the product name");
    let productPrice = +prompt("Please add the product price");
    let productStock = +prompt("Please add the product stock");

    products.push(productName);
    prices.push(productPrice);
    stocks.push(productStock);

    showProducts();
}


let editProductName = () => {
    let productPlace = +prompt ("Please enter the product place(number)") - 1;
    let ProductName = prompt("please enter the new product name");

    products[productPlace] = ProductName;
    showProducts();
}


let editProductPrice = () => {
    let productPlace = +prompt ("Please enter the product place(number)") - 1;
    let ProductPrice = +prompt("please enter the new product Price");

    prices[productPlace] = ProductPrice;
    showProducts();
}

let editProductStock = () => {
    let productPlace = +prompt ("Please enter the product place(number)") - 1;
    let ProductStock = +prompt("please enter the new product Stock");

    stocks[productPlace] = ProductStock;
    showProducts();
}





let deleteProduct = () => {
    let productPlace = +prompt ("Please enter the product place(number)");
    
    products.splice(productPlace - 1, 1);
    prices.splice(productPlace - 1, 1);
    stocks.splice(productPlace - 1, 1);
    showProducts();
}