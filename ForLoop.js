// Question No.1
var txt='HelloWorld'
for (var i= 1; i<=5; i++) {
 console.log(txt)   
}
// Question no.2
for (var i=1;  i <=10; i++){
    console.log(i)
}
// Question no.3
var table=+prompt('Enter a no. to print its multiplication table') 
var len=+prompt('Enter lenght of multiplication table')
for(var i=0; i<=len; i++)
{
    console.log(table+ ' * ' +i+' = '+(table*i) )
}
// Question no.4
var arr=["Nokia","Samsung","Apple","Sony","Huawei"]
for(var i=arr; i<=arr; i++)
    {
        console.log(arr[0])
        console.log(arr[1])
        console.log(arr[2])
        console.log(arr[3])
        console.log(arr[4])
    }
// Question no.5
var arr=['Apple','Banana','Mango','Orange','Strawberry']
for (var  i = 0;  i < arr.length; i++){
        console.log(arr[i]);
    }
console.log('Element at index 0 is '+arr [0])
console.log('Element at index 1 is '+arr [1])
console.log('Element at index 2 is '+arr [2])
console.log('Element at index 3 is '+arr [3])
console.log('Element at index 4 is '+arr [4])
// Question No.6
var num=+prompt('Enter number of item')

var arr=[];

for(var i=0; i<num; i++){
    var item=prompt(`Enter item '${i + 1}:`)
    arr.push(item)
}
console.log('Numbers of items: '+num)
for(var i=0; i<arr.length; i++){
    console.log(arr[i])
}
// Question no.7
console.log('Counting:')
for (var i = 0; i<=20; i++) {
    console.log(i)
}
console.log('Reverse Counting:')
for (var i = 20; i>=0; --i) {
    console.log(i)
}
console.log('Even:')
for (var i = 0; i<=20; i++) {
    console.log(i*2)
}
console.log('odd:')
for (var i = 1; i<=20; i+=2) {
    console.log(i)
}
console.log('Series:')
for (var i = 0; i<=20; i++) {
    console.log(i*1000)
}
// Question no.8
var A=['cake','apple pie', 'cookie', 'chips','patties']
var B=prompt("Welcome to ABC bakery. What you want to order sir / Ma'am?")
var C= false;

for (var i = 0; i < A.length; i++){
    if (A[i] === B){
        C= true;
 }
}

if (C){
        console.log(B + ' is available in our bakery')}

    else  {
        console.log(B + ' Is Not Available')
    }

// Question no.9
var num=['24','53','78','91','12']
var a=Math.max(...num)
console.log(a)

// Question no.10
var num=['24','53','78','91','12']
var a=Math.min(...num)
console.log(a)

// Question no.11
var num=['24','53','78','91','12']
var a=Math.max(...num)
var b=Math.min(...num)
console.log('The Largest number is:'+a)
console.log('The Smallest number is:'+b)

// Question no.12
for(var i=0; i<=20; i++){
    console.log(i*5)
}
// Question no.13
var data=[
    {name:'Ali',scores:'58'},
    {name:'Sami',scores:'73'},
    {name:'Taha',scores:'89'},
    {name:'Inam',scores:'90'}
]
console.table(data)


// question no.14
var scores = [12,45,3,22,34,50]
var stop = +prompt('Enter input value')

for(var i=0; i < scores.length; i++){
   console.log(scores[i])

if(scores[i] == stop){
 break;
}
}

// question no.15
var A=[[1,2,3],[4,5,6],[7,8,9]];
for (var  i = 0; i <A.length; i++) {
    console.log(A[i])
}


// Question no.16
var arr=+prompt('Enter the value')
for (var  i= 1;  i<=arr; i++) {
    console.log(i-0.5)
     console.log(i)
}

// question no.17
for (var i = 0;  i<=20 ; i++) {
    if (i % 2 === 0) {
        console.log(i+' is even')
    }
    else{
        console.log(i+' is odd')
    }
}
// Question no.18
let product = 1;

for (let i = 1; i <= 7; i++) {
  if (i % 2 !== 0) { 
    product *= i; 
  }
}

console.log("The product of odd integers from 1 to 7 is: " + product);

// Question no.19
var stars=+prompt("Enter number")
for (var  i= stars; i > 0; i--) {
    var line="";
    for (var j=1; j<=i; j++) {
        line=line + '*'
    }
    console.log(line)
}
// Question no.20
// part a:
var star=+prompt("Enter the number")
for (var i=1; i<=star; i++) {
    var line=""
    for (var j=1; j<=star; j++) {
        line=line + "*"
    }
    console.log(i +line)
}
// part b:
var star=+prompt("Enter the product")

for (var i=1; i<=star; i++) {
    var line="";
 for (var j=1; j<=i; j++) {
     line=line + ' * '
 }
    console.log(line)
    
}
// part c:
var stars=+prompt("Enter number")
for (var  i= stars; i > 0; i--) {
    var line="";
    for (var j=1; j<=i; j++) {
        line=line + '*'
    }
    console.log(line)
}