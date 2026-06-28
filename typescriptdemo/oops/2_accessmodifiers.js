var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var DigitalWallet = /** @class */ (function () {
    function DigitalWallet(name, initialDeposit, pin) {
        // PROTECTED: Shared with "child" classes (like a Premium Wallet)
        this.loyaltyPoints = 0;
        this.holderName = name;
        this.balance = initialDeposit;
        this.secretPin = pin;
    }
    // PUBLIC METHOD: The gateway to interact with private data
    DigitalWallet.prototype.withdrawMoney = function (amount, enteredPin) {
        if (this.verifyPin(enteredPin)) {
            if (this.balance >= amount) {
                this.balance -= amount;
                console.log("\u20B9".concat(amount, " withdrawn successfully. Remaining: \u20B9").concat(this.balance));
            }
            else {
                console.log("Inadequate funds in your wallet!");
            }
        }
        else {
            console.log("Incorrect PIN. Transaction declined.");
        }
    };
    // PRIVATE METHOD: Internal logic used only by the class itself
    DigitalWallet.prototype.verifyPin = function (pin) {
        return this.secretPin === pin;
    };
    return DigitalWallet;
}());
// Inheritance to demonstrate PROTECTED
var PremiumWallet = /** @class */ (function (_super) {
    __extends(PremiumWallet, _super);
    function PremiumWallet() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    PremiumWallet.prototype.addBonus = function () {
        // We can access loyaltyPoints because it's PROTECTED
        this.loyaltyPoints += 100;
        console.log("Bonus added! Total points: ".concat(this.loyaltyPoints));
        // ERROR: Property 'balance' is private and only accessible within class 'DigitalWallet'
        // this.balance += 500; 
    };
    return PremiumWallet;
}(DigitalWallet));
// --- Execution ---
var myWallet = new DigitalWallet("Arjun Varma", 5000, 1234);
// 1. Accessing PUBLIC properties
console.log("Welcome, ".concat(myWallet.holderName)); // Works fine
// 2. Accessing PRIVATE properties/methods
// console.log(myWallet.balance);    // ERROR: Property 'balance' is private
// myWallet.verifyPin(1234);        // ERROR: Method 'verifyPin' is private
// 3. Using the PUBLIC "Gateway" method
myWallet.withdrawMoney(1000, 1234); // Success! Internal logic handles the private data.
