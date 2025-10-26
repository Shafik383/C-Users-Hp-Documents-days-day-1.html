// alert("welecome to js website")
// document.getElementById("name").innerHTML="MOHAMMAD";
// document.write("my name")
// console.log('this is my intro')
// let city=("sds")
// console.log(city)
// city="churu"



let x=Number(prompt("Enter age  a"))
let y=Number(prompt("Enter gender  b"))

if((x>=18) && (y=="male")){
    console.log("Adult")

}
else{
    console.log("no adult ")
}

let number=prompt("Enter a number")

if(number % 2===0){
    console.log("Even number")
}
else{
    console.log("Odd number")
}



let mark= prompt("Enter your mark")

if(mark>=90){
    console.log("Grade: A+")
}
else if(mark>=75 && mark<90){
    console.log("Grade:A")
}

else if(mark>=60 && mark<75){
    console.log("Grade:B")
}

else if(mark>=50 && mark<60){
    console.log("Grade:C")
}

else if (mark>=45 && mark<50){
    console.log("Grade:D")
}

else{
    console.log("Fail 👎")
}
for(let i=2;i<51;i=i+2){
    console.log(i)
}