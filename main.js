/*Instructions
You are working as a developer for a local café that needs a system to track customer orders. The café serves drinks and pastries, and orders are stored in a
2D array, where each row represents a category (drinks or pastries), and each column represents an order within that category.
Your task is to use the .length property to track the number of items in the café’s order system dynamically.
Tasks:
*/
/*Task 1: Create the Order System
Create a multi-dimensional array called orders with two rows:
● The first row stores three drink orders (e.g., “Latte”, “Tea”, “Espresso”).
● The second row stores three pastry orders (e.g., “Croissant”, “Muffin”, “Bagel”).
*/
let orders = [["Latte", "Tea", "Espresso"],
["Croissant", "Muffin", "Bagel"]];

//Task 2: Log the number of drinks and number of pastries by using .length on each row.
console.log("Number of Drinks: ", orders[0].length);
console.log("Number of Pastries: ", orders[1].length);

/*Task 3: Access Orders Using Bracket Notation Use bracket notation to log a specific drink and a specific pastry using
hardcoded numbers. For example, you might want to log the first drink and last pastry. Do this for three combinations.
*/
//hardcoded 
console.log("First drink:", orders[0][0]);      // Latte
console.log("Last pastry:", orders[1][2]);      // Bagel
console.log("Second drink:", orders[0][1]);     // Tea
console.log("First pastry:", orders[1][0]);     // Croissant
console.log("Third drink:", orders[0][2]);      // Espresso
console.log("Second pastry:", orders[1][1]);    // Muffin


//Task 4: Access Orders Dynamically with Variables
let drinkIndex = 1;
let pastryIndex = 0;
console.log("Selected drink (dynamic):", orders[0][drinkIndex]);  // Tea
console.log("Selected pastry (dynamic):", orders[1][pastryIndex]); // Croissant


//Task 5: Write a loop that logs all the items in the drink category, ensuring the loop dynamically adjusts to the number of items using .length.
console.log("All drinks:");
for (let i = 0; i < orders[0].length; i++) {
  console.log(orders[0][i]);
}

/*Task 6: Add a New Order & Track Length Suppose a new order has been placed: a customer ordered a flat white. Add “flat white” to the drinks category dynamically. 
Log the updated number of drinks after the addition.
Declare two variables and use them with bracket notation to log the selected order dynamically.
*/
orders[0].push("Flat White");  // Add to drinks
console.log("Updated drinks list:", orders[0]);
console.log("Updated number of drinks:", orders[0].length);
let newDrinkIndex = orders[0].length - 1; // Last added drink
let newPastryIndex = 1;                   // Example pastry
console.log("Newly added drink:", orders[0][newDrinkIndex]);
console.log("Another pastry:", orders[1][newPastryIndex]);
