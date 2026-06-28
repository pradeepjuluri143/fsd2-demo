// 1. Using the 'any' type 
var flexibleValue = 10;
flexibleValue = "Now I am a string"; // No error 
flexibleValue = true; // Still no error 
// 2. Using the 'unknown' type 
var mysteryValue = "Hello Vishnu";
// This would cause a compile error without a check: 
// let length: number = mysteryValue.length;  
if (typeof mysteryValue === "string") {
    console.log("Length of unknown string: " + mysteryValue.length);
}
// 3. Using the 'void' type 
function logNotification(message) {
    console.log("ALERT: " + message);
    // return "Success"; // Error: Cannot return value in void function 
}
logNotification("Environment Setup Complete!");
