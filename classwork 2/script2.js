let studients = {
    names : {name:"peterson", age:12, grade: "Basic 6", favSubject: "English"},
    isAdmin: false,
    register : function(){
        
      this.isAdmin =  !this.isAdmin
      console.log(this.names)
     
    }
}


studients.register()
console.log(studients["isAdmin"])
console.log(studients.names)
studients.names.badAt = "Maths"
console.log(studients.names)

let {name, age, grade, favSubject} = studients.names
console.log(name,age, grade,favSubject)


let  Examstudients = {...studients.names , aspiration : "to become a pilot"}

console.log(Examstudients)

function cal (...calculate){
    let average = 0;
    calculate.forEach(numbers =>{
        average +=numbers
    })
    return average / calculate.length; 
}

console.log(cal(2,4,5,6))






let children = {
    namess: "jonathan",
    agess:12,
    qualified: true,
    determineQualification : function(){

        this.qualified = !this.qualified
        if(this.qualified){
            console.log("you are qualified")
        }else{
    console.log("you are not qualified")

        }
    },

   message: "you are qualified"
}

children.determineQualification()



console.log(children.message)

let updatedChildenDetail = {...children, chores: "cleaning"}


console.log(children)
console.log(updatedChildenDetail)

let {namess} = children

console.log(namess)
let aspirants = {
   aspirant1 : {name:"james",
                age:12,
               class: "jss2",
               },

   aspirant2 : {name:"john",
                age:18,
               class: "ss3",
               },
   aspirant3 : {name:"jacks",
                age:17,
               class: "ss2",
               }
}

let astronants = [
             {name:"james",
                age:12,
               class: "jss2",
               },

              {name:"john",
                age:18,
               class: "ss3",
               },
              {name:"jacks",
                age:17,
               class: "ss2",
               }
            ]
function fetchAspirants(...aspirants){
 aspirants.forEach(individual =>{
  console.log( individual)
 })
}
children.forEach(response => {
    console.log(response.name)
})