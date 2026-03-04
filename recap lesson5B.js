// 1.Create an arrow function that accepts a number n and prints all even numbers from 1 to n

let number=(n)=>{
    for (num=0;num<=n;num+=2){
        console.log("This is an even number",num);
        
    }
}

number(80)

// 2.Create an arrow function that prints all odd numbers from 1 to n using a while loop

console.log("..............");

let no=1
let odd=(n)=>{
    while (no<=n) {
        console.log("This is an odd number",no);
        no=no+2
        
        
    }
}
odd(100)


// 3.Create an arrow function that prints numbers from n down to 1

console.log(".....................");


let decrease=(n)=>{
    let numb=n
    while(numb>=1){
        console.log("The number is",numb);
        numb=numb-1
        
    }
}
decrease(100)


// 4.Write an arrow function square that takes a number as a parameter and logs its square 

console.log("..................");

let square=(n)=>{
    squarenumber=2**2
    console.log("The sguare number is ",squarenumber);
    
}
square(2)
