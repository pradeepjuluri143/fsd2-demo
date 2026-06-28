// <T> tells TypeScript: "This function works with any type T"
// This function takes an array of items and returns the first item
function getFirstPackage(items) {
    // We don't know what T is yet, but we know it's the first element of the array
    return items[0];
}
// Another example: A function to wrap an item in a "Delivery Box"
function wrapInBox(item) {
    return {
        parcel: item,
        timestamp: new Date()
    };
}
// --- Usage ---
// 1. Working with a list of City Names (Strings)
var cities = ["Mumbai", "Delhi", "Bangalore"];
var firstCity = getFirstPackage(cities); // T becomes string
console.log("Sending first parcel to: ".concat(firstCity.toUpperCase()));
// 2. Working with Pincodes (Numbers)
var pincodes = [400001, 110001, 560001];
var firstPin = getFirstPackage(pincodes); // T becomes number
console.log("Starting delivery at Pincode: ".concat(firstPin));
var phone = { brand: "Samsung", model: "S24" };
var packedPhone = wrapInBox(phone); // T becomes Electronic
console.log("Packed item: ".concat(packedPhone.parcel.brand, " at ").concat(packedPhone.timestamp));
// Note: TypeScript is smart! 
// You can often omit the <Type> and it will "infer" it:
var autoCity = getFirstPackage(cities); // Works perfectly!
