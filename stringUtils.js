//Converts the first letter of a string to uppercase.
function capitalize(str){
  return str.charAt(0).toUpperCase() + str.slice(1);
}

//Reverses the characters in a string.
function reverse(str) {
    return str.split("").reverse().join("");
}

//Checks if a substring exists within a string and returns true or false.
function contains(str, substr) {
    return str.includes(substr);
}

/*
console.log(capitalize("jake"));
console.log(reverse("jake"));
console.log(contains("My name is john.", "john"));
console.log(contains("My name is john.", "jake"));
*/
module.exports = {capitalize : capitalize , reverse : reverse, contains : contains};