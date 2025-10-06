// percentage:
var a=parseFloat(prompt('Enter Physics no.'))
var b=parseFloat(prompt('Enter Maths no.'))
var c=parseFloat(prompt('Enter Computer no.'))
var d=parseFloat(prompt('Enter Chemistry no.'))
var total= a+b+c+d;
var percentage= total/ 4;
var grade=""
if (percentage>=90) {
    grade="A+"
    
}
else if (percentage>=80)
    {
        grade="A"
    }
else if (percentage>=70)
    {
        grade="B"
    }
else if (percentage>=60)
    {
        grade="C"
    }
else if (percentage>=50)
    {
        grade="D"
    }
else 
    {
        grade="Fail"
    }
alert("Total"+Total + "\nPercentage"+Percentage + "\nGrade"+Grade)

// calculator

var a,b,c,operator;
 a=parseFloat(prompt('Enter First No.'))
 b=parseFloat(prompt('Enter Second No.'))
operator=prompt('Run Any Operator')
if (operator == "+")
{
    c=a+b;
    alert(c);
}
else if(operator == "-")
{
    c=a-b;
    alert(c);
}
else if(operator == "*")
{
    c=a*b;
    alert(c);
}
else if(operator == "/")
{
    c=a/b;
    alert(c);
}
else if(operator == "%")
{
    c=a%b;
    alert(c);
}
else
{
    alert('not valid')
}


// OR:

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