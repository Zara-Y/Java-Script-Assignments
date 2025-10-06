// Qno.1
var num=+prompt('Enter any number')
if (num % 3 == 0) {
    alert('The number is divisible by 3')
}
else
{
    alert('The number is not divisible by 3')
}
// Qno.2
var num=prompt('Enter any number')
if (num % 2 == 0) {
    alert('The number is Even')
}
else
{
    alert('The number is Odd')
}
// Qno.3
var age=prompt('Enter your age')
if (age >= 18) {
    alert('Old Enough')
}
else 
{
    alert('Too Young')
}
// Qno.4
var name=prompt('enter Your Name')
if (name == 'Zara') {
    alert("A charming overlaps in names! \nI'am happy to meet you")
}
else 
{
    alert("H'i Good Morning " + name)
}
// Qno.5
var num=parseInt(prompt('Enter any number'))
switch(num % 3){
    case 0:
    alert(num + " is divisible by 3")
        break;
    default:
        alert(num + " is not divisible by 3")
        break;
}
// Qno.6
var char= prompt('Enter Character OR number')
var num;
if (char >= 'A' && char <= 'Z') {
    alert("It's a Uppercase Letter")
}
else if (char >= 'a' && char <= 'z') {
     alert("It's a lowercase Letter")
}
else if (char >= '65' && char <= '90') {
    alert("It's a Uppercase Letter")
}
else if (char <= '97' && char >= '122') {
     alert("It's a lowercase Letter")
}
else {
    alert ("It's a another character")
}
// Qno.7
var num1=+prompt('Enter number 1')
var num2=+prompt('Enter number 2')
var opt=prompt('Enter any operator')
switch(opt){
        case'+':
        alert(num1 + num2)
        break;
    case'-':
        alert(num1 - num2)
        break;
        case'*':
        alert(num1 * num2)
        break;
        case'/':
        alert(num1 / num2)
        break;
        case'%':
        alert(num1 % num2)
        break;
    default:
        alert('Not Valid')
}
// Qno.8
var time=prompt('Please enter your time')
if (time >= 0 && time <= 1200) {
    alert('Good Morning')
}
else if (time >= 1200 && time <= 1700) {
    alert('Good Aftermoon')
}
else if (time >= 1700 && time <= 2100) {
    alert('Good Evening')
}
else if (time >= 2100 && time <= 2359) {
    alert('Good Night')
}
// Qno.9
var year=parseFloat(prompt('Please enter the year in YYYY format'))
if ((year % 4 === 0 && year % 100 !== 0 ) || (year % 400 === 0)){
    alert(year + " is a leap year")
}
else 
{
    alert(year +" is not a leap year")
}
// Qno.10
var password=('zara.123')
var user=prompt('Enter Password')
if (user == password) {
    alert('Correct! The password you entered matches the original password')
}
else 
{
    alert('Incorrect password')
}
// Qno.11
var firstname=prompt("Enter your name")
if (firstname == "Fahad") {
    alert("Hello Fahad")
}
else
{
    alert("You are not Fahad")
}
// Qno.12
var greeting;
var hour = prompt('Enter current hour')
if (hour < 18) {
    alert(greeting  =' Good Day')
}
else
{
    alert(greeting = 'Good Evening')
}
// Qno.13
var num1=prompt('Enter first number ')
var num2=prompt('Enter second number')
if (num1 > num2) {
    alert('The greater number is '+num1)
}
else if (num2 > num1) {
    alert('The greater number is ' +num2)
}
else 
{
    alert('They both are equal')
}
// Qno.14
var num=prompt('Enter any number')
if (num > 0) {
    alert(num +' is positive')
}
else if (num < 0) {
    alert(num +' is negative ')
}
else if (num == 0) {
    alert(num +' is zero')
}
// Qno.15
var hour=prompt('Enter current hour \n(In 24 hour clock format (e.g:14 for 2pm & 15 for 3pm))')
if (hour >= 6 && hour <= 9) {
    alert('BreakFast is served ')
}
else if (hour >= 11 && hour <= 13) {
    alert('Time for Lunch ')
}
else if (hour >=17 && hour <= 20) {
    alert("It's Dinner Time")
}
else 
{
    alert("Sorry you'll have to wait, or get a snacks")
}
// Qno.16
// part1:
var value=(true)
typeof(value)
'boolean'
// part2:
var value='boat'
typeof(value)
'string'
// part3:
var value=(20)
typeof(value)
'number'
// part4:
var value= Hello;
typeof(value)
'undefined'
// Qno.17
var char=prompt('Enter any character (e.g:string of lenght 1)')
 if (char == 'a') {
    alert("It's a Vowel (True)")
}
 else if (char == 'e') {
        alert("It's a Vowel (True)")
    }
 else if (char == 'i') {
     alert("It's a Vowel (True)")
 }   
 else if (char == 'o') {
     alert("It's a Vowel (True)")
 } 
 else if (char == 'u') {
     alert("It's a Vowel (True)")
 } 
 else if (char == 'A') {
     alert("It's a Vowel (True)")
 } 
 else if (char == 'E') {
     alert("It's a Vowel (True)")
 }             
 else if (char == 'I') {
     alert("It's a Vowel (True)")
 } 
 else if (char == 'O') {
     alert("It's a Vowel (True)")
 } 
  else if (char == 'U') {
     alert("It's a Vowel (True)")
 } 
else
{
    alert('False')
}
// Qno.18
if (10 != 8) {
    alert('True')
}
else
{
    alert('False')
}
// Qno.19
var month=prompt("Enter month number")
switch(month){
    case '1':
    alert('January')
    break;
    case '2':
    alert('February')
    break;
    case '3':
    alert('March')
    break;
    case '4':
    alert('April')
    break;
    case '5':
    alert('May')
    break;
    case '6':
    alert('June')
    break;
    case '7':
    alert('July')
    break;
    case '8':
    alert('August')
    break;
    case '9':
    alert('September')
    break;
    case '10':
    alert('October')
    break;
    case '11':
    alert('November')
    break;
    case '12':
    alert('December')
    break;
    default:
    alert('Invalid Month')
    break;
}
// Qno.20
var age=prompt('Enter your age')
    var ages=17;
 (age >= 18) ? alert('Old Enough') : alert('Too Young')