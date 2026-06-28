// 1. Traditional Named Function (The "Full Form")
// Full Form: function functionName(parameters): returnType { body }
function calculateTotalTraditional(price, taxRate) {
    return price + (price * taxRate);
}
// 2. Arrow Function (The Concise Form)
// This is the same logic as above but using the => (fat arrow) syntax.
var calculateTotalArrow = function (price, taxRate) {
    return price + (price * taxRate);
};
// 3. Shorthand Arrow Function
// If the function only has one line, we can omit 'return' and the curly braces {}.
var getWelcomeMessage = function (theatre) { return "Welcome to ".concat(theatre, " Cinemas!"); };
// --- Testing the Program ---
var ticketPrice = 250; // Price in Rupees
var gstRate = 0.18; // 18% GST
console.log(getWelcomeMessage("PVR"));
// Using the traditional method
var total1 = calculateTotalTraditional(ticketPrice, gstRate);
console.log("Total (Traditional): \u20B9".concat(total1));
// Using the arrow function method
var total2 = calculateTotalArrow(ticketPrice, gstRate);
console.log("Total (Arrow): \u20B9".concat(total2));
/* INLINE COMPARISON:
  Traditional: function(a: number): number { return a * a; }
  Arrow:       (a: number): number => a * a;
*/ 
