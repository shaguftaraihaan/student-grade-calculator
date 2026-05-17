// Concept 1: The Array to store all subject marks dynamically
let marksArray = [];

// Function to push input value into our array
function addMark() {
    const inputElement = document.getElementById('marksInput');
    const mark = parseFloat(inputElement.value);

    // Basic validation check
    if (isNaN(mark) || mark < 0 || mark > 100) {
        alert("Please enter a valid mark between 0 and 100.");
        return;
    }

    marksArray.push(mark); // Adding data to the array
    
    // Update the HTML display to show current array items
    document.getElementById('marksDisplay').innerText = marksArray.join(', ');
    
    // Clear input box for next entry
    inputElement.value = '';
    inputElement.focus();
}

// Function executing Loops and Conditions
function calculateResult() {
    if (marksArray.length === 0) {
        alert("Please add at least one subject mark first!");
        return;
    }

    let total = 0;
    
    // Concept 2: The Loop to step through the array elements
    for (let i = 0; i < marksArray.length; i++) {
        total += marksArray[i];
    }

    // Mathematical average calculation
    let average = total / marksArray.length;

    // Concept 3: Conditional statements (if-else ladder) to assign a grade
    let grade;
    if (average >= 90) {
        grade = "A+ (Excellent)";
    } else if (average >= 80) {
        grade = "A (Very Good)";
    } else if (average >= 70) {
        grade = "B (Good)";
    } else if (average >= 60) {
        grade = "C (Pass)";
    } else {
        grade = "F (Fail)";
    }

    // Reveal the result container and update values
    document.getElementById('resTotal').innerText = total;
    document.getElementById('resAverage').innerText = average.toFixed(2);
    document.getElementById('resGrade').innerText = grade;
    document.getElementById('resultBox').classList.remove('hidden');
}

// Clear state back to empty array
function resetCalculator() {
    marksArray = [];
    document.getElementById('marksDisplay').innerText = '';
    document.getElementById('resultBox').classList.add('hidden');
}