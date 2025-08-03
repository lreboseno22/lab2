// Fizz Buzz

// Loop through all numbers from 1 to 100.
// If a number is divisible by 3, log “Fizz.”
// If a number is divisible by 5, log “Buzz.”
// If a number is divisible by both 3 and 5, log “Fizz Buzz.”
// If a number is not divisible by either 3 or 5, log the number.

for (let i = 1; i < 100; i++) {
    if ((i % 3 == 0) && (i % 5 == 0)) {
        console.log("Fizz Buzz");
    } else if (i % 3 == 0) {
            console.log("Fizz");
        } else if (i % 5 == 0) {
            console.log("Buzz");
        } else {
            console.log(`${i}`);
        }
}

// Feeling Loopy

// Loop through the characters of a given CSV string.
// Store each “cell” of data in a variable.
// When you encounter a comma, move to the next cell.
// When you encounter the “\r\n” sequence, move to the next “row.”
// Log each row of data.
// You do not need to format the data, the following works well.
// console.log(cell1, cell2, cell3, cell4);

const csvString = "ID,Name,Occupation,Age\\n42,Bruce,Knight,41\\n57,Bob,Fry Cook,19\\n63,Blaine,Quiz Master,58\\n98,Bill,Doctor’s Assistant,26";

let cell1 = "";
let cell2 = ""; 
let cell3 = ""; 
let cell4 = "";
let cellCounter = 1;

for (let i = 0; i < csvString.length; i++) {
  let char = csvString[i];
  let nextChar = csvString[i + 1]

  if (char === "\\" && nextChar === "n") {
    // End of row
    console.log(cell1, cell2, cell3, cell4);

    cell1 = ""; 
    cell2 = ""; 
    cell3 = ""; 
    cell4 = "";
    cellCounter = 1;
    i++; 
  } 
  else if (char === ",") {
    // Move to next cell
    cellCounter++;
  } 
  else {
    // Add char to cell
    if (cellCounter === 1) {
      cell1 += char;
    } else if (cellCounter === 2) {
      cell2 += char;
    } else if (cellCounter === 3) {
      cell3 += char;
    } else if (cellCounter === 4) {
      cell4 += char;
    }
  }
}

// Console.log the last row
if (cell1 || cell2 || cell3 || cell4) {
  console.log(cell1, cell2, cell3, cell4);
}

// Prime Time

// Create a loop that searches for the next prime number, starting at n and incrementing from there
let num = 5;
let current = num + 1;

while (true) {
  let isPrime = true;

  // Numbers less than 2 are not prime
  if (current < 2) {
    isPrime = false;
  }

  let i = 2;
  while (i < current) {
    if (current % i === 0) {
      isPrime = false;
      break;
    }
    i++;
  }

  if (isPrime) {
    console.log(current);
    break;
  }

  current++;
}