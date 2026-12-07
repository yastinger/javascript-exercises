let n = 32;

// I'm not sure how I did this
for(i = 1; i <= n; i++) {
    let isPrime = true;
    if (i === 1) {
        isPrime = false
    }
    else if (i % 2 === 0 && i != 2) {
        continue
    }
    else {
        for (j = 2; j < i; j++ ) {
            if (i % 2 === 0) {
                isPrime = false;
            }
            else if (j % 2 != 0 ) {
                if (i % j === 0) {
                    isPrime = false;
                }
            }
        }
        
    }
    if (isPrime) {
        alert(i)
    }
}