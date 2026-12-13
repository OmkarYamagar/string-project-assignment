function getText() {
    return document.getElementById("inputString").value;
}

function showOutput(result) {
    document.getElementById("output").innerHTML = result;
}

// 1. Find String Length
function findLength() {
    let text = getText();

    showOutput("String Length: " + text.length);
}

// 2. Convert to Uppercase
function toUpper() {
    let text = getText();

    showOutput("Uppercase: " + text.toUpperCase());
}

// 3. Convert to Lowercase
function toLower() {
    let text = getText();

    showOutput("Lowercase: " + text.toLowerCase());
}

// 4. Reverse String
function reverseString() {
    let text = getText();

    let result = text.split("").reverse().join("");

    showOutput("Reversed String: " + result);
}

// 5. Check Palindrome
function checkPalindrome() {
    let text = getText();

    let cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, "");

    let reversed = cleaned.split("").reverse().join("");

    if (cleaned === reversed && cleaned.length > 0) {
        showOutput("It is a Palindrome!");
    } else {
        showOutput("It is Not a Palindrome!");
    }
}

// 6. Count Vowels
function countVowels() {
    let text = getText();

    let count = 0;

    for (let char of text.toLowerCase()) {
        if ("aeiou".includes(char)) {
            count++;
        }
    }

    showOutput("Total Vowels: " + count);
}

// 7. Count Words
function countWords() {
    let text = getText().trim();

    let count = text === "" ? 0 : text.split(/\s+/).length;

    showOutput("Total Words: " + count);
}

// 8. Clear Text
function clearText() {
    document.getElementById("inputString").value = "";

    showOutput("Your result will appear here.");
}