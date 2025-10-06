
// question no.1
var arr=[]
console.log(arr)

// question No.2
var arr= Array()
console.log(arr)

// question No.3
var arr=['Fruits']
console.log(arr)

// question no.4
var arr=[20]
console.log(arr)

// question no.5
var arr=[true]
console.log(arr)

// question no.6
var arr=['zara','yasir',16,true]
console.log(arr)

// question no.7
var arr=['SSC','HSC','BCS','BS','BCOM','MS','M.Phil','PhD']
console.log(arr)
console.log(('1) '+ arr[0]))
console.log(('2) '+ arr[1]))
console.log(('3) '+ arr[2]))
console.log(('4) '+ arr[3]))
console.log(('5) '+ arr[4]))
console.log(('6) '+ arr[5]))
console.log(('7) '+ arr[6]))
console.log(('8) '+ arr[7]))

// question no.8
var Name=['Michael','Jhon','Tony']
var score=[320 , 230 , 480]
var totalmarks='500'
var percentage1= ((score [0] / totalmarks) * 100)
var percentage2= ((score [1] / totalmarks) * 100)
var percentage3= ((score [2] / totalmarks) * 100)
console.log('Score of '+ Name[0] + ' is ' + score[0] + '. Percentage:'+ percentage1 + '%' )
console.log('Score of '+ Name[1] + ' is ' + score[1] + '. Percentage:'+ percentage2 + '%' )
console.log('Score of '+ Name[2] + ' is ' + score[2] + '. Percentage:'+ percentage3 + '%' )

// question no.9
var arr=['red','green','blue']
console.log(arr)
// part a
var arr=['red','green','blue']
var colors=prompt('what color you  want to add in beginning')
arr.unshift(colors)
console.log(arr)
// part b 
var arr=['blue','white','green']
var color=prompt('what color did you want to add in the end')
arr.push(color)
console.log(arr)
// part c
  var arr=['blue','white','green']
var color=prompt('what first color did you want to add in the beginning')
var colors=prompt('what second color did you want to add in the beginning')
arr.unshift(color , colors)
console.log(arr)
// part d
var arr=['blue','white','green','black','yellow','red']
arr.shift()
console.log(arr)
// part e
var arr=['blue','white','green','black','yellow','red']
arr.pop()
console.log(arr)
// part f
var arr=['blue','white','green','black']
var color=parseInt(prompt('At which index you want to add color (index number please)'))
var colors=prompt('What color you want to add at that index (color name please)')
arr.splice(color,0,colors)
console.log(arr)
// part g
var arr=['blue','white','green','black']
var color=parseInt(prompt('At which index you want to delete color (index number please)'))
var extract= arr.splice(color)
console.log(extract)
 
// Question No.10
var arr=[320,230,480,120]
arr.sort((a, b) => a - b);
console.log(arr)

// Question no.11
var cities=['Karachi','Lahore','Islamabad','Quetta','Peshawar']
var selectedcities=[...cities]
selectedcities.pop()
selectedcities.splice(0,2)
console.log('cities',cities)
console.log('selected cities',selectedcities)

// Question no.12:
// part a:
var array=['This','is','my','cat']
var arr=array.join(',')
console.log("Array: ",arr)

// part b:
var array=['This','is','my','cat']
var arr=array.join(' ')
console.log("String: ",arr)

// Question no.13
var arr=['Keyboard','Mouse','Printer','Monitor']
var devices=['Keyboard','Mouse','Printer','Monitor']
var dev=devices.join(",")
console.log('Devices:',dev)
console.log(arr[0])
console.log(arr[1])
console.log(arr[2])
console.log(arr[3])


// Question no.14
var arr=['Keyboard','Mouse','Printer','Monitor']
var devices=['Keyboard','Mouse','Printer','Monitor']
var dev=devices.join(",")
console.log('Devices:',dev)
console.log(arr[3])
console.log(arr[2])
console.log(arr[1])
console.log(arr[0])