let productName = "Laptop";
console.log(`Product Name: ${productName}`);

let price = "50000";
console.log(`Price: ${price}`);

let quantity = "2";
console.log(`Quantity: ${quantity}`);

let convertedPrice = Number(price);
let convertquantity = Number(quantity);

let totalAmount = convertedPrice * convertquantity;
console.log(`Total Amount: ${totalAmount}`);

let discount = Math.round((totalAmount * 10) / 100);
console.log(`Discount (10%): ${discount}`);

let finalAmount = totalAmount - discount;
console.log(`Final Amount: ${finalAmount}`);
