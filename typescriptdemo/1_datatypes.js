// 1. String: Storing text
var userName = "Alice";
// 2. Number: Storing numeric values (integers or decimals)
var userAge = 25;
// 3. Boolean: Storing true/false logic
var isMember = true;
console.log("Data type of userName is --> " + typeof userName); // Output: string
console.log("Data type of userAge is --> " + typeof userAge); // Output: number
console.log("Data type of isMember is --> " + typeof isMember); // Output: boolean  
// A simple function using these types
function displayUserProfile(name, age, active) {
    console.log("User: ".concat(name));
    console.log("Age: ".concat(age));
    console.log("Status: ".concat(active ? "Active" : "Inactive"));
}
displayUserProfile(userName, userAge, isMember);
// --- WHY THIS MATTERS ---
// If you try to do this, TypeScript will show an error:
// userAge = "twenty-five"; // Error: Type 'string' is not assignable to type 'number'.
