const sumAll = function(a, b) {
    let valid;
    if (!Number.isInteger(a) || !Number.isInteger(b)) {
        valid = false
    }
    else if (a < 0 || b < 0) {
        valid = false
    }
    else {
        valid = true
    }
    if (valid) {
        let total = 0;
        let min = Math.min(a, b);
        let max = Math.max(a,b)
        for (i = min; i <= max; i++) {
            total += i; 
        }
        return total;
    }
    else {
        return "ERROR"
    }
   
};

// Do not edit below this line
module.exports = sumAll;
