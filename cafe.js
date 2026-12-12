//
const cafeName = "Corner Cafe";
let customer = "Nino";
let drink = "latte";
let cupCount = 1;
let totalPrice = 6;
let isPaid = false;

console.log (cafeName + " is open.");

console.log("customer: " + customer);
console.log("order: " + cupCount + " x " + drink);
console.log("total: " + totalPrice + " gel");
console.log("paid: " + isPaid);

console.log(typeof customer + " " + typeof cupCount + " " + typeof isPaid);

console.log(`customer: ${customer}\norder: ${cupCount} x ${drink}\ntotal: ${totalPrice} gel \npaid: ${isPaid}`);

// customer wanted to drink another latte, so she decided to order another one. So total price was doubled. 
cupCount = cupCount + 1;
totalPrice = totalPrice + 6;
isPaid = true

console.log("---after changes---");
console.log(`order: ${cupCount} x ${drink}\ntotal: ${totalPrice} gel \npaid: ${isPaid}`);

console.log ("===========================");
console.log (cafeName);
console.log ("===========================");
console.log (`customer: ${customer}\norder: ${cupCount} x ${drink}\ntotal: ${totalPrice} gel \npaid: ${isPaid}`);
console.log ("=============================");
console.log (`Thank you, ${customer}!`);



cupCount = cupCount - 1;
let orderLine = "Order Line";
console.log(`order: ${cupCount} x ${drink}`);
// Now we have one fewer latte, because the quantity has decreased.
let phoneNumber = "552235490";
let tableNumber =15;
console.log (`phone number: ${phoneNumber}\ntable number: ${tableNumber}`);
console.log (typeof phoneNumber + " " + typeof tableNumber);