//  FOR LOOP ANSWERS
for(let i = 1; i<=20; i+=2){
    console.log(i);   
}

for(let i=1; i<=10; i++){
    console.log('5 x ' + i + ' = ' + i*5);
    
}

for(let i =10; i >= 1; i--) {
    console.log(i);
}
for(let i=1; i<=5; i++){
    console.log(i*i);  
}

let count = 0;
for(let i=1; i<=50; i++){
    if(i % 3 === 0){
        count++;
    }
}
console.log("numbers divisible by 3: " + count);

let name= "Aliza";
for(let i =0; i< name . length; i++){
    console.log(name[i]);
}

// WHILE LOOP ANSWERS
let e = 1;
while(e<=5){
    console.log("Hello");
    e++;
}

let number =1;
while(number<=50){
    console.log(number);
 number++;
}

let odd =1;
while(odd <= 15){
    console.log(odd);
    odd += 2;
}

let c =1;
while(c<=10){
    console.log(c * c);
    c++;
}

let num= parseInt(prompt("Enter a number (0 to stop):"));
while(num !==0){
    console.log("You entered:" + num);
    num =parseInt(prompt("Enter another number(0 to stop):"));
}
console.log("You entered 0. Program stopped.");

let i=5;
while(i>=1){
    console.log(i);
    i--;
}
console.log("GO!");







