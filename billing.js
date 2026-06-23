let productName = prompt("Enter Product Name");
let productPrice = Number(prompt("Enter Product Price"));
let quantity = Number(prompt("Enter Quantity"));

let totalBill = productPrice * quantity;
let finalAmount;

if (totalBill > 5000) {
    finalAmount = totalBill - (totalBill * 10 / 100);
    console.log("10% Discount Applied");
} else {
    finalAmount = totalBill;
    console.log("No Discount");
}

console.log("Product Name: " + productName);
console.log("Total Bill: " + totalBill);
console.log("Final Amount: " + finalAmount);
