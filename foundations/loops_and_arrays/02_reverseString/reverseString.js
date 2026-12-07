const reverseString = function(word) {
    let listOfWord = word.split("");
    listOfWord.reverse();
    return listOfWord.join("");
};

// Do not edit below this line
module.exports = reverseString;
