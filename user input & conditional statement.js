// Qno.1
var name=prompt('Enter Your Name Please')
// Qno.2
alert('Bye ,'+ name)
var number=parseInt(prompt('Enter a Number To Print Its Multiplication Table (Only 6 )'))
if (number == "1") {
    alert('1*1=1 \n 1*2=2 \n 1*3=3 \n 1*4=4 \n 1*5=5 \n 1*6=6 \n 1*7=7 \n 1*8=8 \n 1*9=9 \n 1*10=10')
}
else if (number == "2")
{
    alert('2*1=2 \n 2*2=4 \n 2*3=6 \n 2*4=8 \n 2*5=10 \n 2*6=12 \n 2*7=14 \n 2*8=16 \n 2*9=18 \n 2*10=20')
}
else if (number == "3")
{
    alert('3*1=3 \n 3*2=6 \n 3*3=9 \n 3*4=12 \n 3*5=15 \n 3*6=18 \n 3*7=21 \n 3*8=24 \n 3*9=27 \n 3*10=30')
}
else if (number == "4")
{
    alert('4*1=4 \n 4*2=8 \n 4*3=12 \n 4*4=16 \n 4*5=20 \n 4*6=24 \n 4*7=28 \n 4*8=32 \n 4*9=36 \n 4*10=40')
}
else if (number == "5")
{
    alert('5*1=5 \n 5*2=10 \n 5*3=15 \n 5*4=20 \n 5*5=25 \n 5*6=30 \n 5*7=35 \n 5*8=40 \n 5*9=45 \n 5*10=50')
}
else if (number == "6")
{
    alert('6*1=6 \n 6*2=12 \n 6*3=18 \n 6*4=28 \n 6*5=30 \n 6*6=36 \n 6*7=42 \n 6*8=48 \n 6*9=54 \n 6*10=60')
}
else {
    alert('5*1=5 \n 5*2=10 \n 5*3=15 \n 5*4=20 \n 5*5=25 \n 5*6=30 \n 5*7=35 \n 5*8=40 \n 5*9=45 \n 5*10=50')
}
// Qno.3
var city=prompt('Please enter your city name')
if (city == 'Karachi') {
    alert('Welcome to city of lights')
}
else 
{
    alert('Welcome to ' + city)
}
// Qno.4
var gender=prompt('Please enter your gender')
if (gender == 'male') {
    alert('Good Morning Sir')
}
else if (gender == 'female') {
    alert('Good Morning Ma,am')
}
// Qno.5
var signal=prompt('Please enter a color of road traffic signal')
if (signal == 'Red') {
    alert('Vehicles must stop')
}
else if (signal == 'Yellow') {
    alert('Vehicles should get ready to move')
}
else if (signal == 'Green') {
    alert('Vehicles can move now')
}
// Qno.6
var currentage=prompt('Please enter your current age')
var maxage=prompt('Please enter your max age')
if (currentage <= maxage) {
    alert('You are welcome')
}
else
{
    alert('You are not welcome')
}
// Qno.7
var fuel=prompt('Please enter your current remaining fuel (in liters)')
if (fuel <= 0.25) {
    alert('Please refill the fuel in your car')
}
else {
    alert('Your fuel average is good')
}
// Qno.8
// part 1
var a=4
if (++a === 5) {
    alert('given condition a is true')
}
(displayed)
// part2
var b=82
if (b++ === 83) {
    alert('given condition of b is true')
}
undefined

// (not displayed)
// part3
var c=12
if (c++ === 13) {
    alert('condition 1 is true')
}
undefined
if (c === 13) {
    alert('condition 2 is true')
}
undefined
if (++c < 14) {
    alert('condition 3 is true')
}
undefined
if (c === 14) {
    alert('condition 4 is true')
}
undefined
// (condition 2,4 displayed)
// part 4
var materialcost=20000
var laborcost=2000
var totalcost=materialcost + laborcost
if (totalcost === laborcost + materialcost) {
    alert('The cost equals')
}
// (displayed)
// part 5
if (true) {
    alert('true')
}
if (false) {
    alert('false ')
}
// (true displayed)
// part 6
if ( 'car' < 'cat') {
    alert('car is smaller than cat')
}
(displayed)
// Qno.9
var a=+prompt('Enter Physics no.')
var b=+prompt('Enter Maths no.')
var c=+prompt('Enter Computer no.')
var total=+prompt('total marks')
var obtained= a+b+c+d;
var percentage= (obtained/total)*100;
var grade,remark;
if (percentage>=80) {
    grade="A-one"
    remarks="Excellent"
    
}
else if (percentage>=70)
    {
        grade="A"
        remarks="Good"
    }
else if (percentage>=60)
    {
        grade="B"
        remarks="You need to improve"
    }

else 
    {
        grade="Fail"
        remarks="Sorry"
    }

alert("Total Marks "+total + "\nObtained Marks"+obtained + "\nPercentage "+percentage + "\nGrade "+grade + "\nRemarks "+remarks)
// Qno.10
var a=prompt('Name of item 1')
var b=+prompt('Price of item 1')
var c=+prompt('Ordered quantity of item 1')
var d=prompt('Name of item 2')
var e=+prompt('Price of item 2')
var f=+prompt('Ordered quantity of item 2')
var shippingcost=+prompt('Shipping charges')

var item1=b*c;
var item2=e*f;
var totalcost=item1+item2+shippingcost
var discount='0';
if (totalcost>=2000) {
    discount= totalcost*0.10;
    FinalPrice = discount-totalcost;
}
alert('Price of ' + a + ' is ' + b + 
    '\nQuantity of ' + a + ' is ' + c +  
    '\n Price of ' + d + ' is ' + e + 
    '\n Quantity of ' + d + ' is ' + f +
    '\n\n Shippingcharges ' + shippingcost + 
   '\n Total Cost of your order is ' + totalcost + 
    '\n Discount Price is ' + FinalPrice
    )
// Qno.11
var secret=8
var guess=prompt('Guess the secret no.(1 to 10)')
if (guess == secret) {
    alert('Bingo! Correct Answer')
}
else if (guess+1 == secret || guess-1 == secret) {
    alert('Close enough to guess to the correct answer')
}
else{
    alert('Wrong guess try again')
}
// Qno.12
var num=+prompt('Enter a Number')
if (num % 3 === 0 ) {
    alert('Diviser of 3')
}
else
{
    alert('Not a Divisor of 3')
}
// Qno.13
var a=prompt('Enter name of team A')
var teama=+prompt('Enter score of team A')
var b=prompt('Enter name of team B')
var teamb=+prompt('Enter score of team B')
if (teama > teamb) {
     alert( a +' won')
}
else if (teamb > teama) {
    alert( b + ' won')
}
else {
    alert('Its Tie')
}
// Qno.14
var string=('Pakistan')
var number= ('6')
var boolean= ('True')
undefined
alert('Pakistan is a string ')
alert('6 is a number')
alert('True is boolean')
undefined
// Qno.15
var num=prompt('Enter a number')
if (num % 2 === 0) {
    alert(num + ' is even')
}
else 
{
    alert(num + ' is odd')
}
// Qno.16
var temp=+prompt('Enter the Temperature')
if (temp >= '40') {
    alert('It is too hot outside')
}
else if (temp >='30') {
    alert('The whether today is normal')
}
else if (temp >= '20') {
    alert('Todays Whether is cool')
}
else if (temp >= '10') {
    alert('OMG! Todays whether is soo cool')
}
// Qno.17
var c;
var a=parseFloat(prompt('Enter First No.'))
var b=parseFloat(prompt('Enter Second No.'))
var operator=prompt('Run Any Operator')
if (operator == "+")
{
    alert(c=a+b)
}
else if(operator == "-")
{
    
    alert(c=a-b)
}
else if(operator == "*")
{
    
    alert(c=a*b)
}
else if(operator == "/")
{
    
    alert(c=a/b)
}
else if(operator == "%")
{
    
    alert(c=a%b)
}
else
{
    alert('not valid')
}
undefined
// Qno.18
var dayname=prompt('Enter Day name')
 if (dayname == 'Saturday') {
    alert('Its weekend')
}
else if (dayname == 'Sunday') {
    alert('Yay! Its a holiday')
}
else
{
    alert('Week Day')
}
// Qno.19
var score=+prompt('Please enter your score')
if (score >= '50') {
    alert('You are passed')
}
else
{
    alert('Try again')
}
// Qno.20
var a=prompt('Enter number 1')
var b=prompt('Enter number 2')
if (a > b) {
    alert("The greater number is " + a )
}
else if (b > a) {
    alert("The greater number is " + b)
}
else if (a == b) {
    alert("They are equal")
}
// Qno.21
var lang=prompt('Enter langueage code (e.g. "es" "de" "en")')
if (lang == "es") {
    alert('Hola Mundo')
}
else if (lang == "de") {
    alert('Hallo Welt')
}
else if (lang == "en") {
    alert('Hello World')
}
// Qno.22
var num=prompt('Enter a number')
if (num > 0) {
    alert('The number is positive')
}
else if (num < 0) {
    alert('The number is negative')
}
// Qno.23
var a=prompt('Please enter a number')
var b=prompt('Please enter a noun')
alert(a+b)