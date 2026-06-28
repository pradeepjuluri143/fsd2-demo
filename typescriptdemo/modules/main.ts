// Importing the Ticket class to use it
import { Ticket } from './TicketLogic';
import { Passenger } from './Passenger';

// 1. Create a passenger object based on the imported interface
const traveler: Passenger = {
    name: "Suresh Kumar",
    age: 45,
    berthPreference: "Lower"
};

// 2. Initialize the Ticket class
const myTicket = new Ticket(traveler, 1200, 12626); // Kerala Express

// 3. Execute the logic
myTicket.printTicket();