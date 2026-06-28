// 1. Define the "Minimum Requirement" interface
interface TaxableEntity {
    panNumber: string;
    annualIncome: number;
}

// 2. Generic function with a CONSTRAINT
// <T extends TaxableEntity> means: 
// "T can be any type, but it MUST have the properties of TaxableEntity"
function calculateTaxReport<T extends TaxableEntity>(person: T): void {
    const taxRate = 0.20; // 20% flat tax for example
    const taxOwed = person.annualIncome * taxRate;
    
    console.log(`--- Tax Summary for PAN: ${person.panNumber} ---`);
    console.log(`Annual Income: ₹${person.annualIncome}`);
    console.log(`Tax Payable: ₹${taxOwed}`);
    console.log("------------------------------------------\n");
}

// --- Usage ---

// Example A: A regular individual
interface Individual {
    name: string;
    panNumber: string;
    annualIncome: number;
    profession: string;
}

const ravi: Individual = {
    name: "Ravi Teja",
    panNumber: "ABCDE1234F",
    annualIncome: 800000,
    profession: "Software Engineer"
};

// This works because 'Individual' has panNumber and annualIncome
calculateTaxReport(ravi);

// Example B: A Small Business
interface SmallBusiness {
    businessName: string;
    panNumber: string;
    annualIncome: number;
    gstin: string;
}

const myDhaba: SmallBusiness = {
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