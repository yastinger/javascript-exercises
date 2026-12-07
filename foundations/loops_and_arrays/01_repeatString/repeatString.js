const repeatString = function(word, toRepeat) {
    if (toRepeat < 0) {
        return "ERROR";
    } 
    let total = "";
    for (let i = 0; i < toRepeat; i++) {
        total += word;
    }
    return total;
};

// Do not edit below this line
module.exports = repeatString;
