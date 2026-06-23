let foods = [
    "Pizza",
    "Burger",
    "Biryani",
    "Fried Rice",
    "Noodles",
    "Sandwich",
    "Icream bun",
];

console.log("First Item: " + foods[0]);
console.log("Last Item: " + foods[foods.length - 1]);
console.log("Total Number of Items: " + foods.length);

console.log("Food Items:");

for (let food of foods) {
    console.log(food);
}