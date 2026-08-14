//STORING OF ITEMS
// let car = ["ferrari", 1000, "12km/hr"]

// let ferrari = {
//     name :"ferrari",
//     horsePower: 1000,
//     speed: "12km/hr",

// }

// let goku ={
//     name:"goku",
//     specialAbility:{
//         strength:2000
//     },
//     activateStrength: function(){
//         console.log("strength activated")
//     },

    

//     stage:this.name
// }

// let box = document.getElementById("box")


// goku.activateStrength()

// let studients = [
//     {name:"Brad",class:"jss3", age:12},
//     {name:"jane",class:"ss2",age:15},
//     {name:"maxwell",class:"jss3", age:13}
// ]

// studients.forEach(studient =>{
//    let template = `<h1> name: ${studient.name} </h1>
//    <p> Age: ${studient.age} </p>
//    <p> class: ${studient.class} </p> 
//    ` 
// box.insertAdjacentHTML("beforebegin",template)
  
// })




// the test
// let classinfo = [
//     {name: "Efosa", class:"Jss3", age:16, score: 70 },
//     {name: "JohnBull", class:"ss3", age:10, score: 10 },
//     {name: "Patrick", class:"Jss1", age:20, score: 40 },
//     {name: "Henry", class:"Jss2", age:25, score: 10 },
//     {name: "Stonner", class:"ss2", age:18, score: 20 },
//     {name: "Mike", class:"Jss3", age:16, score: 60 },
//     {name: "Og", class:"Jss5", age:15, score: 70 },
// ]


// classinfo.forEach(eachstudent =>{
//     console.log(`${eachstudent.name}, is ${eachstudent.age} years old and he is in ${eachstudent.class}, his test score is ${eachstudent.score}`)
// })


// const passed = [
//  {score: 50},
//  {score: 50},
//  {score: 50},
//  {score: 50},
//  {score: 50},
//  {score: 50},
//  {score: 50},
// ]

// const eachstudent = [
//     {names:"Efosa"},
//     {names:"Efe"},
//     {names:"Henry"},
//     {names:"Og"},
//     {names:"Mike"},
//     {names:"Johnbull"},
//     {names:"Patrick"},
// ]

// let Efosainfo = eachstudent.find(eachstudent.name === "Efosa")




// creating an oblject for a UBA user
function attack(multiplier,message,playerName,damagetype){
   let realDamage = this.damage * multiplier
   let NewTokenValue = this.totalToken -= realDamage
   this.totalToken.value = NewTokenValue
   Number(realDamage)
   let livefeed = `${message} ${damagetype} from ${playerName} damage: ${realDamage} Token, Remaining Token: ${NewTokenValue}`
   console.log(livefeed)

}
let gamedefault ={
    totalToken :1000,
    damage: 100,
    activateSteal: attack,
    activatedrain: attack
}

gamedefault.activateSteal(2,"You","john","Steal")
gamedefault.activatedrain(4, "You","joy","Drain")
gamedefault.activatedrain(4, "You","joy","Drain")



// crate an object for uBA user to credit, and debit users

function transaction(sender,amount,transactionType){

   let newBalance = this.accBalance  //we used this here which would be inherited by the caller of this function

   //if statement to determine if it a credit or debit so we'll know of we are removing
   //or  adding to balance
   if(transactionType === "credit"){
   newBalance += amount
}else{
     newBalance -= amount
   }
   

   //alert which shows in the console
   let alert  = `Hello ${this.name} your account ${this.accountNumber} 
  has been ${transactionType}  ${amount} your new balance is ${newBalance}`

  console.log(alert)
}




//default user informations.
let UBAuser = {
    name:"Josam",
    accountNumber : 2206157573,
    accountType: "current",
    accBalance: 30000000,
    credit : transaction,
    debit : transaction,

}
//calluing the function and passing the approprate argum,ents based on the parameters that was added to the functions earlier
UBAuser.credit("jonathan",14000000,"credit")
UBAuser.debit("jonathan",14000000,"debit")