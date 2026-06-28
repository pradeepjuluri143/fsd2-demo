class FixedDeposit {
  // 1. Properties (Fields)
  public customerName: string;
  public principalAmount: number;
  public interestRate: number; // Annual rate in %
  public tenureYears: number;

  // 2. Constructor Overloading
  // Signature 1: Default/Standard FD (e.g., standard 1-year tenure)
  constructor(name: string, amount: number);
  
  // Signature 2: Custom FD with specific tenure and rate
  constructor(name: string, amount: number, rate: number, years: number);

  // Implementation Signature (The actual code logic)
  constructor(name: string, amount: number, rate?: number, years?: number) {
    this.customerName = name;
    this.principalAmount = amount;
    
    // Logic for "Default" values if 3rd and 4th arguments aren't provided
    this.interestRate = rate ?? 6.5; // Default Indian bank rate ~6.5%
    this.tenureYears = years ?? 1;   // Default 1 year
  }

  // 3. Methods
  // Calculates maturity amount using Simple Interest for clarity
  public calculateMaturity(): number {
    const interest = (this.principalAmount * this.interestRate * this.tenureYears) / 100;
    return this.principalAmount + interest;
  }

  // Method to display account summary
  public displayDetails(): void {
    console.log(`--- FD Receipt ---`);
    console.log(`Customer: ${this.customerName}`);
    console.log(`Principal: ₹${this.principalAmount}`);
    console.log(`Rate: ${this.interestRate}%`);
    console.log(`Tenure: ${this.tenureYears} year(s)`);
    console.log(`Maturity Amount: ₹${this.calculateMaturity()}`);
    console.log('------------------\n');
  }
}

// --- Using the Class ---

// Scenario A: Using the "Default" constructor logic (Standard FD)
const standardFD: FixedDeposit= new FixedDeposit("Rajesh Kumar", 50000);

// Scenario B: Using the overloaded constructor (Senior Citizen FD)
const seniorCitizenFD : FixedDeposit = new FixedDeposit("Anjali Sharma", 100000, 7.5, 3);

// 4. Using Properties and Methods post-construction
standardFD.displayDetails();
seniorCitizenFD.displayDetails();

// Updating a property manually (e.g., a mid-term correction)
seniorCitizenFD.principalAmount = 110000; 
console.log(`Updated Maturity for Anjali: ₹${seniorCitizenFD.calculateMaturity()}`);