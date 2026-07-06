// find the sum of n numbers
let n = 10;
let sum = 0;
for(let i=0; i<=n; i++)
{
    sum = sum + i;
}
console.log("Sum of "+n+" number is : "+sum);
console.log("")

// table of n
let i=1;
while(i <= n)
{
    console.log(n+" * "+i+" = "+i*n);
    i++;
}
console.log("")

// check Prime number or not using for loop
let numPrimeCheck = 15;
let flag = 1;
for(let i =2; i <= numPrimeCheck/2; i++)
{
    if(numPrimeCheck % i == 0)
    {
        flag = 0;
        break;
    }
}
if(flag == 1)
    console.log(numPrimeCheck+" is Prime Number.");
else
    console.log(numPrimeCheck+" is Not a Prime Number.");
console.log("")


// print all factor of number using while loop
let factorNumber = 36;
let factorCount = 0;
let j =1;
while(j <= factorNumber)
{
    if(factorNumber % j == 0)
    {
        factorCount++;
        console.log(j);
    }
    j++;
}
console.log("Total Factor of "+factorNumber+" is "+factorCount);
console.log("")


// sum of digit of a number using do while loop
let digit = 139;
let temp = digit;
let sumDigit = 0;
let rem = 0;
do{
    rem = temp % 10;
    sumDigit += rem;
    temp = parseInt(temp / 10); 
}while(temp > 0);
console.log(digit +" of all digit sum = "+sumDigit);
console.log("")


// armstrong number  (NOTE: this code only for 3 digit number check armstrong or not)
let armstrongdigit = 153;
let duplicate = armstrongdigit;
let sumDigitA = 0;
let remA = 0;
while(duplicate > 0){
    remA = duplicate % 10;
    sumDigitA += remA*remA*remA;
    duplicate = parseInt(duplicate / 10); 
}
if(armstrongdigit == sumDigitA)
    console.log(armstrongdigit+" is Armstrong number");
else
    console.log(armstrongdigit+" is Not an Armstrong number");
console.log("")

