function sumInput() {
    let keepGoing = true;
    let numbers = []
    while(keepGoing) {
        let question = prompt("Enter a number to sum: ('Insert a string to sum')")
        if (question === "" 
            || Number.isNaN(+question) 
            || typeof question === "undefined" 
            || question === null ) {
            keepGoing = false
            
        }
        else {
            numbers.push(+question)
        }
    }
    let sum = 0;
    for (number of numbers) {
        sum += number
    }
    alert(sum)
}

sumInput()