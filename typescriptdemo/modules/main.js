"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Importing the Ticket class to use it
var TicketLogic_1 = require("./TicketLogic");
// 1. Create a passenger object based on the imported interface
var traveler = {
    name: "Suresh Kumar",
    age: 45,
    berthPreference: "Lower"
};
// 2. Initialize the Ticket class
var myTicket = new TicketLogic_1.Ticket(traveler, 1200, 12626); // Kerala Express
// 3. Execute the logic
myTicket.printTicket();
