function pow(x,n) {
    let result = 0
    for (let i = 1; i <= n; i++) {
        result *= x
    }
    return x
}

const x = Number(prompt("What`s the x?"))
const n = Number(prompt("To the power of? "))

alert(pow(x,n))