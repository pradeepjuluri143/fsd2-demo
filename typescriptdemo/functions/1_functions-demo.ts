// 1. Parameter & Return Types (Explicit)
// This function takes a string and returns a string
function greet(name: string): string {
    return `Namaste, ${name}!`;
}

// 2. Default Parameters
// If 'city' is not provided, it defaults to "Hyderabad"
function getLocation(city: string = "Hyderabad"): string {
    return `Location: ${city}`;
}

// 3. Optional Parameters (using ?)
// 'message' can be skipped when calling this function
function sendAlert(phoneNumber: number, message?: string): void {
    console.log(`Sending SMS to ${phoneNumber}...`);
    if (message) {
        console.log(`Content: ${message}`);
    }
}

// 4. REST Parameters (using ...)
// Captures multiple arguments into a single array
function calculateTotalScores(...scores: number[]): number {
    return scores.reduce((total, current) => total + current, 0);
}



// --- Testing the Experiment ---

console.log(greet("Prabhas"));                // Param/Return
//console.log(greet(1));                        // Error as number is not assignable to string
console.log(getLocation());                   // Default (uses Hyderabad)
console.log(getLocation("Vijayawada"));       // Default (overridden)
sendAlert(9876543210);                        // Optional (omitted)
sendAlert(9876543210, "Movie starts now!");   // Optional (provided)

const total = calculateTotalScores(10, 20, 30, 40); // REST
console.log(`Total Score: ${total}`);
