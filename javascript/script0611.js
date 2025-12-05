// ---------- Hoisting -------------



// var a = 20 ;
// console.log(a);

/*
let a;

a = 20;

console.log(a);

*/



// console.log(a);

// var a = 20;

/*

var a;

console.log(a); // undfiend

a = 20;


*/

// app();

// function app(){
//     console.log("Hello world");
// }





// --------- Math ---------


// let num = 20.5;

// console.log(Math.random() * 100);
// console.log(Math.floor(num));
// console.log(Math.ceil(num));
// console.log(Math.round(num));
// console.log(Math.floor(Math.random() * 1000));

// sqrt , sign , trunc , abs , pow 


// ----------- Date ------------






// console.log("Html");
// console.log("css");
// console.log("js");

// setTimeout(()=>{
//     console.log("node");
// },5000)

// console.log("React");



// setInterval(()=>{

// let date = new Date();
// console.log(`[${date.getHours()}:0${date.getMinutes()}:${date.getSeconds()}]`);

// },1000)



// ------------- Callback -----------

// function greet(a ,b , cb){
//     console.log(a + b);
//     cb();
// }

// function sayBye(){
//     console.log("Bye bye"); 
// }

// greet(1 ,2, sayBye);


// --------- Promise -------------

let friend = new Promise((res , rej)=>{

    let meet = true;

    if(meet){
        res("I m coming...")
    }else{
        rej("I am not coming...")
    }

});


friend
.then((response)=>{
    console.log(response);
})
.catch((error)=>{
    console.log(error);
})
.finally(()=>{
    console.log("This will always run...🏃🏃🏃🏃");
    
})



