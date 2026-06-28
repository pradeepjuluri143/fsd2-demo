// 1. Parameter & Return Types (Explicit)
// This function takes a string and returns a string
function greet(name) {
    return "Namaste, ".concat(name, "!");
}
// 2. Default Parameters
// If 'city' is not provided, it defaults to "Hyderabad"
function getLocation(city) {
    if (city === void 0) { city = "Hyderabad"; }
    return "Location: ".concat(city);
}
// 3. Optional Parameters (using ?)
// 'message' can be skipped when calling this function
function sendAlert(phoneNumber, message) {
    console.log("Sending SMS to ".concat(phoneNumber, "..."));
    if (message) {
        console.log("Content: ".concat(message));
    }
}
// 4. REST Parameters (using ...)
// Captures multiple arguments into a single array
function calculateTotalScores() {
    var scores = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        scores[_i] = arguments[_i];
    }
    return scores.reduce(function (total, current) { return total + current; }, 0);
}
// --- Testing the Experiment ---
console.log(greet("Prabhas")); // Param/Return
//console.log(greet(1));                        // Error as number is not assignable to string
console.log(getLocation()); // Default (uses Hyderabad)
console.log(getLocation("Vijayawada")); // Default (overridden)
sendAlert(9876543210); // Optional (omitted)
sendAlert(9876543210, "Movie starts now!"); // Optional (provided)
var total = calculateTotalScores(10, 20, 30, 40); // REST
console.log("Total Score: ".concat(total));
