// 2. Generic function with a CONSTRAINT
// <T extends TaxableEntity> means: 
// "T can be any type, but it MUST have the properties of TaxableEntity"
function calculateTaxReport(person) {
    var taxRate = 0.20; // 20% flat tax for example
    var taxOwed = person.annualIncome * taxRate;
    console.log("--- Tax Summary for PAN: ".concat(person.panNumber, " ---"));
    console.log("Annual Income: \u20B9".concat(person.annualIncome));
    console.log("Tax Payable: \u20B9".concat(taxOwed));
    console.log("------------------------------------------\n");
}
var ravi = {
    name: "Ravi Teja",
    panNumber: "ABCDE1234F",
    annualIncome: 800000,
    profession: "Software Engineer"
};
// This works because 'Individual' has panNumber and annualIncome
calculateTaxReport(ravi);
var myDhaba = {
    businessName: "Highway Dhaba",
    panNumber: "FGHIJ5678K",
    annualIncome: 1500000,
    gstin: "27AAAAA0000A1Z5"
};
// This also works because 'SmallBusiness' fulfills the constraint
calculateTaxReport(myDhaba);
// --- ERROR DEMO ---
/*
const invalidData = { name: "Unknown", income: 500 };
calculateTaxReport(invalidData);
// ERROR: Property 'panNumber' is missing.
// The constraint ensures we don't process data without a PAN!
*/ 
