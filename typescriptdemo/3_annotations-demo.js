// 1. Variable Annotations with Telugu Movie Data
var movieTitle = "Baahubali: The Beginning";
var releaseYear = 2015;
var isBlockbuster = true;
// 2. Function Parameter and Return Type Annotations
// This function strictly takes a string and a number, and must return a string.
function getMovieStatus(title, year) {
    return "".concat(title, " was a massive hit released in ").concat(year, ".");
}
// 3. Array Annotations (List of strings)
var leadActors = ["Prabhas", "Rana Daggubati", "Anushka Shetty", "Tamannaah"];
// 4. Using the annotated variables and functions
var summary = getMovieStatus(movieTitle, releaseYear);
console.log(summary);
console.log("Starring: ".concat(leadActors.join(", ")));
console.log("Is it a blockbuster? ".concat(isBlockbuster ? "Yes, Jai Mahishmati!" : "No"));
/* TYPE SAFETY CHECK:
   If you tried to assign a number to the title:
   movieTitle = 2015; // Error: Type 'number' is not assignable to type 'string'.
*/ 
