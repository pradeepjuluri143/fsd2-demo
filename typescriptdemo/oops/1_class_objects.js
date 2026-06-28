var FixedDeposit = /** @class */ (function () {
    // Implementation Signature (The actual code logic)
    function FixedDeposit(name, amount, rate, years) {
        this.customerName = name;
        this.principalAmount = amount;
        // Logic for "Default" values if 3rd and 4th arguments aren't provided
        this.interestRate = rate !== null && rate !== void 0 ? rate : 6.5; // Default Indian bank rate ~6.5%
        this.tenureYears = years !== null && years !== void 0 ? years : 1; // Default 1 year
    }
    // 3. Methods
    // Calculates maturity amount using Simple Interest for clarity
    FixedDeposit.prototype.calculateMaturity = function () {
        var interest = (this.principalAmount * this.interestRate * this.tenureYears) / 100;
        return this.principalAmount + interest;
    };
    // Method to display account summary
    FixedDeposit.prototype.displayDetails = function () {
        console.log("--- FD Receipt ---");
        console.log("Customer: ".concat(this.customerName));
        console.log("Principal: \u20B9".concat(this.principalAmount));
        console.log("Rate: ".concat(this.interestRate, "%"));
        console.log("Tenure: ".concat(this.tenureYears, " year(s)"));
        console.log("Maturity Amount: \u20B9".concat(this.calculateMaturity()));
        console.log('------------------\n');
    };
    return FixedDeposit;
}());
// --- Using the Class ---
// Scenario A: Using the "Default" constructor logic (Standard FD)
var standardFD = new FixedDeposit("Rajesh Kumar", 50000);
// Scenario B: Using the overloaded constructor (Senior Citizen FD)
var seniorCitizenFD = new FixedDeposit("Anjali Sharma", 100000, 7.5, 3);
// 4. Using Properties and Methods post-construction
standardFD.displayDetails();
seniorCitizenFD.displayDetails();
// Updating a property manually (e.g., a mid-term correction)
seniorCitizenFD.principalAmount = 110000;
console.log("Updated Maturity for Anjali: \u20B9".concat(seniorCitizenFD.calculateMaturity()));
