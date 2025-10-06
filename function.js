// Question 1
function code(){
    alert("Hello, GoodMorning")
}
code()
code()
// question 2
function displaydate(){
    document.getElementById("demo").innerHTML = Date()
}
displaydate()
// question 3
function greet(){
    var a=prompt("Please enter your first name")
    var b=prompt("Please enter your last name")
    document.write('Good Morning '+a + b + '! Nice to meet you ' )
}
greet()
// question 4
function sum(){
    var a=+prompt("Enter num 1")
        var b=+prompt("Enter num 2")
        document.write(a+b)

}
sum()
// question 5
function calc(){
    a=+prompt("Enter num 1")
        b=+prompt("Enter num 2")
    c=prompt("Enter any operator")
    if (c  == '+') {
        document.write(a+b)
    }
    else if (c  == '-') {
        document.write(a-b)
    }
    else if (c  == '*') {
        document.write(a*b)
    }
    else if (c  == '/') {
        document.write(a/b)
    }
    else if (c  == '%') {
        document.write(a%b)
    }
    else {
        document.write("Not valid")
    }
}
calc()
// question 6
function squares(){
    var a=+prompt("Enter any number")
    document.write(a*a)
}
squares()
// question 7
function factorial(){
    var a=+prompt("Enter number")
    if (a < 0) {
        document.write("Factorial is not defined for negative numbers.")
    }
    else if(a == 0 || a == 1){
        document.write("1")
    }
    else{
        for(var i=2; i<=a; i++ ){
            document.write(result *= i  )
        }
        return result;
    }

}
factorial()
