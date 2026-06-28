// Define a namespace to group Indian ID validation logic
var GovernmentID;
(function (GovernmentID) {
    // This constant is PRIVATE to the namespace (not exported)
    // Students cannot access this from outside
    var aadhaarLength = 12;
    // We use the 'export' keyword INSIDE the namespace 
    // to make these functions accessible from the outside
    function validateAadhaar(id) {
        // Simple logic: check if it's numeric and exactly 12 digits
        var isNumeric = /^\d+$/.test(id);
        return isNumeric && id.length === aadhaarLength;
    }
    GovernmentID.validateAadhaar = validateAadhaar;
    function validatePAN(pan) {
        // PAN Format: 5 Alphabets, 4 Digits, 1 Alphabet
        var panRegex = /[A-Z]{5}[0-9]{4}[A-Z]{1}/;
        return panRegex.test(pan.toUpperCase());
    }
    GovernmentID.validatePAN = validatePAN;
    // Nested Namespace (Optional: advanced concept for freshers)
    var Tax;
    (function (Tax) {
        function calculateGST(amount) {
            return amount * 0.18; // Standard 18% GST
        }
        Tax.calculateGST = calculateGST;
    })(Tax = GovernmentID.Tax || (GovernmentID.Tax = {}));
})(GovernmentID || (GovernmentID = {}));
// --- Using the Namespace ---
// Notice how we use the 'Dot Notation' (NamespaceName.FunctionName)
var myAadhaar = "123456789012";
var myPAN = "ABCDE1234F";
console.log("Is Aadhaar Valid? ".concat(GovernmentID.validateAadhaar(myAadhaar)));
console.log("Is PAN Valid? ".concat(GovernmentID.validatePAN(myPAN)));
// Accessing the nested namespace
var billAmount = 1000;
var tax = GovernmentID.Tax.calculateGST(billAmount);
console.log("GST on \u20B9".concat(billAmount, " is \u20B9").concat(tax));
// ERROR DEMO:
// console.log(GovernmentID.aadhaarLength); 
// The line above will fail because 'aadhaarLength' was not exported!
