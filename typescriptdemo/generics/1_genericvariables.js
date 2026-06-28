// <T> is a placeholder for a 'Type'. 
// It means: "I will tell you what type this is when I actually use it."
var Locker = /** @class */ (function () {
    function Locker(initialItem) {
        this.contents = initialItem;
    }
    // This method returns the generic type T
    Locker.prototype.getItem = function () {
        console.log("Accessing locker...");
        return this.contents;
    };
    // This method accepts a new item of type T
    Locker.prototype.depositItem = function (newItem) {
        this.contents = newItem;
        console.log("Locker updated successfully.");
    };
    return Locker;
}());
// --- Usage ---
// 1. Using it for Cash (Number)
// Here, T becomes 'number'
var cashLocker = new Locker(5000);
var cash = cashLocker.getItem();
console.log("Current Balance: \u20B9".concat(cash));
// 2. Using it for Documents (String)
// Here, T becomes 'string'
var documentLocker = new Locker("Property Papers - Mumbai Flat");
console.log("Stored Document: ".concat(documentLocker.getItem()));
var goldLocker = new Locker({ weightGrams: 50, purity: "24K" });
var myGold = goldLocker.getItem();
console.log("Gold Weight: ".concat(myGold.weightGrams, "g"));
// ERROR DEMO:
// cashLocker.depositItem("Gold Coin"); 
// This will FAIL because cashLocker was initialized as a <number> locker.
