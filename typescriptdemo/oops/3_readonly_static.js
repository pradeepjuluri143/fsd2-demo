var BankBranch = /** @class */ (function () {
    function BankBranch(name, accNo) {
        this.accountHolder = name;
        this.accountNumber = accNo; // Initial assignment is allowed
        // Accessing a static member inside the constructor
        BankBranch.totalAccountsCreated++;
    }
    // STATIC METHOD: Can be called without creating a "new" object
    BankBranch.getBankPolicy = function () {
        console.log("Welcome to ".concat(this.bankName, ". All FDs are subject to market risks."));
        // Note: 'this.accountHolder' would fail here because static methods 
        // don't know which specific customer they are talking to.
    };
    BankBranch.prototype.showAccount = function () {
        console.log("Holder: ".concat(this.accountHolder));
        console.log("Acc No: ".concat(this.accountNumber));
    };
    // 1. STATIC: Shared by all objects. Belongs to the Class, not the "instance".
    BankBranch.bankName = "HDFC Bank";
    BankBranch.totalAccountsCreated = 0;
    return BankBranch;
}());
// --- Execution ---
// Accessing STATIC members (Use the Class name, not the object)
console.log(BankBranch.bankName);
BankBranch.getBankPolicy();
// Creating specific account objects
var user1 = new BankBranch("Suresh Raina", "HDFC000123");
var user2 = new BankBranch("Deepika P.", "HDFC000456");
// 3. Testing READONLY
console.log(user1.accountNumber); // Works: we can read it.
// user1.accountNumber = "HDFC999999"; // ERROR: Cannot assign to 'accountNumber' because it is a read-only property.
// 4. Testing STATIC persistence
console.log("Total Accounts in System: ".concat(BankBranch.totalAccountsCreated)); // Output: 2
