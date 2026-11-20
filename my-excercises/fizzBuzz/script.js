let answer = parseInt(prompt("Enter a number! "));

for (i = 1; i <= answer; i++) 
{
    if (i % 3 === 0 && i % 5 === 0)
    {
        alert("FizzBuzz");
    }
    else if (i % 3 === 0) 
    {
        alert("Fizz");
    }
    else if (i % 5 === 0) 
    {
        alert("Buzz")
    }
    else 
    {
        alert(i)
    }
}