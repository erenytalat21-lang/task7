// var userName = ( window.prompt("Enter your name"));
// var age = Number( window.prompt("Enter your Age"));


// console.log("hello " + userName );
// console.log("your age is " + age);



// var name = window.prompt("Enter your name")
// var age = Number(window.prompt("Enter your age"))
// var birthYear = 2026 - age;








// console.log("Hello " + name +"! you are " + age + " years old and you were born around " + birthYear )

// var egp = Number(window.prompt("Enter your coin"))

// var usd = egp / 47.22;
// var eur = egp / 54.35;
// var gbp = egp / 61.95;

// console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");















// var egp = Number(window.prompt("Enter your coin"));

// var usd = (egp / 47.22).toFixed(2);
// var eur = (egp / 54.35).toFixed(2);
// var gbp = (egp / 61.95).toFixed(2);

// console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");















// var number = Number(window.prompt("Enter the number to check"))

// if( number % 2 === 0){
//     console.log(number + " is an even number");
// }
// else{
//     console.log(number + " is an odd number");
// }
















// var time = Number(window.prompt("What is the time ?"))

// if( time <= 11){
//     console.log("Good morning!")

// }



// else if( time <= 17){
//     console.log("Good afternoon!")
// }
// else if( time <= 24){
//     console.log("Good evening!")

// }

















// 55555


// var score1 = Number(window.prompt("Enter your sciences score"))
// var score2 = Number(window.prompt("Enter your arabic degree"))
// var score3 = Number(window.prompt("Enter your math degree"))

// var avg = ((score1 + score2 + score3 / 3) .toFixed(2));

// if( avg < 49 ){
//     console.log( "Average: " + avg +", Status: Fail")
// }
// else if( avg >= 50 ){
//     console.log("Average: " + avg + ", Status: Pass")

// }






// var egp = Number(window.prompt("Enter your coin"));

// var usd = Math.floor(egp / 47.22);
// var eur = Math.floor(egp / 54.35);
// var gbp = Math.floor(egp / 61.95);

// console.log(
//   egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP"
// );








// var num1 = Number(window.prompt("Enter first number"))
// var num2 = Number(window.prompt("Enter secound number"))
// var operator = window.prompt("Enter the operator you want to do")

// switch(operator) {
//     case "+":
//         console.log(num1 +" + "+ num2 +" = " +(num1 + num2));
//         break;
//     case "-":
//         console.log( num1 +" - "+ num2+ " = "+ (num1 - num2));
//         break;
//     case "*":
//         console.log( num1 +" * " +num2 +" = " +(num1 * num2));
//         break;
//     case "/":
//         console.log( num1 +" / "+ num2+ " = "+ (num1 / num2));
//         break;
// }


// var num = Number(window.prompt("Enter a number"));
// var operator = "";

// for (var i = 1; i <= 10; i++) {
//     operator += num + " x " + i + " = " + (num * i) + "\n";
// }

// console





// var num = Number(window.prompt("Enter a number"));

// for( var i = 2; i <= 10; i+=2 ){
//     console.log(i)

// }







// var number = 1 ;

// for (var i = 1; i <= 5; i++) {
//     number = number * i;
// }

// console.log(number);









// var n = 1

// while( n * n <= 50){
//     n++
//     console.log(n)
// }


// var num1 = Number(window.prompt ("Enter your first number"))
// var num2 = Number(window.prompt ("Enter your secound number"))

// num1 = num1 + num2
// num2 = num1 - num2
// num1 =num1- num2
// console.log("Afret Swapping: num1="+ num1 + ", num2=" + num2)



// var age = Number(window.prompt("Enter your age"))
// var ticket = window.prompt("Do you have a ticket?")

// if( age >=18 || ticket === "yes"){
//     console.log ("Access granted: true")
// }
// else{
//     console.log("Access granted: false")
// }




// 13



// var a = Number(window.prompt("Enter your first number"))
// var b = Number(window.prompt("Enter your secound number"))
// var c = Number(window.prompt("Enter your third number"))


// if (a > b) {
//     if (a > c) {
//     console.log("Largest number is: " + a)
//     } else {
//     console.log("Largest number is: " + c)
//     }
// } else {
//     if (b > c) {
//     console.log("Largest number is: " + b)
//     } else {
//     console.log("Largest number is: " + c)
//     }
// }

// 14


// var hour = Number(window.prompt("How many Hours you work?"))
// var salary = Number(window.prompt("Enter your salary"))

// if( hour <= 40){
//     var regular = hour * salary
//     var overtime = 0
// }
// else{
//     var regular = 40 * salary
//     var overtime = (hour - 40)* (salary * 1.5)

// }
// var totalsalary = regular + overtime

// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + totalsalary)



// 15

// var weight = Number(prompt("Enter your weight (kg):"));
// var height = Number(prompt("Enter your height (m):"));

// var bmi = weight / (height * height);
// var bmiFixed = bmi.toFixed(2);

// var category;

// if (bmi < 18.5) {
//     category = "Underweight";
// } else if (bmi < 25) {
//     category = "Normal weight";
// } else if (bmi < 30) {
//     category = "Overweight";
// } else {
//     category = "Obese";
// }

// console.log("BMI: " + bmiFixed + " - " + category);





// 16

// var num = Number(window.prompt("please add a first number"));
// var tax = num * (10 / 100);
// var discount = num * (5 / 100);
// var final = num + tax - discount;
// var cost= num + tax
// if (num > 100) {
//     console.log("Subtotal: $"+num+", Tax: $"+tax+", Discount: $"+discount+", Final: $"+final);
// }
// else{
//     console.log("Subtotal: $"+num+", Tax: $"+tax+", Discount: $0, Final: $"+cost);
// }




// 17


// var operation = Number(prompt());

// if (operation === 1) {
//     var currentBalance = Number(prompt());
//     console.log("Your balance is: $" + currentBalance);
// } else {
//     var amount = Number(prompt());
//     var currentBalance = Number(prompt());

//     switch (operation) {
//         case 2:
//             console.log("Withdrew $" + amount + ". New balance: $" + (currentBalance - amount));
//             break;

//         case 3:
//             console.log("Deposited $" + amount + ". New balance: $" + (currentBalance + amount));
//             break;
//     }





// 18

// for (var i = 1; i <= 100; i++) {
//     if (i % 15 === 0) {
//     console.log("FizzBuzz"+" ");
// } 
//     else if (i % 3 === 0) {
//     console.log("Fizz"+" ");
// }
//     else if (i % 5 === 0) {
//     console.log("Buzz"+" ");
// }
//     else {
//     console.log(i+" ");
// }
// }








// var rows = Number(prompt("Enter rose"));

// for (var i = 1; i <= rows; i++) {
//     var line = "";
//     for (var j = 1; j <= i; j++) {
//         line += "*";
//     }
//     console.log(line);
// }









// 20

// var num = Number(window.prompt("Please enter a number"));

// var result = "";

// for (var i = 1; i <= num; i++) {

//     for (var j = 1; j <= num - i; j++) {
//         result += " ";
//     }

//     for (var k = 1; k <= i; k++) {
//         result += "*";
//     }

//     result += "\n";
// }

// console.log(result);




