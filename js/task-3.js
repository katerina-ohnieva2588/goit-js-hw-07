const nameInputField = document.getElementById("name-input");
const nameDisplay = document.getElementById("name-output");

nameInputField.addEventListener("input", function() {
let userInput = nameInputField.value;
let cleanText = userInput.trim();

if (cleanText === "") {
nameDisplay.textContent = "Anonymous";
} else {
nameDisplay.textContent = cleanText;
}
}); 
