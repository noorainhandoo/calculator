// Get the display element
const display = document.getElementById('display');

// Function to append a value to the display
function appendToDisplay(value) {
    display.value += value;
}

// Function to clear the display
function clearDisplay() {
    display.value = '';
}

// Function to delete the last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Function to calculate the result
function calculateResult() {
    try {
        // Use the eval() function to evaluate the string expression
        // Note: eval() can be a security risk if used with untrusted user input,
        // but it's simple and acceptable for this small, self-contained project.
        const result = eval(display.value);
        
        // Check if the result is a valid number
        if (isNaN(result) || !isFinite(result)) {
            display.value = 'Error';
        } else {
            display.value = result;
        }
    } catch (error) {
        // If an error occurs during evaluation (e.g., "5 / 0"), show 'Error'
        display.value = 'Error';
    }
}