// Mobile navigation toggle
const mobileToggle = document.getElementById('mobileToggle');
const nav = document.getElementById('nav');

if (mobileToggle && nav) {
    mobileToggle.addEventListener('click', () => {
        nav.classList.toggle('open');
    });

    // Close nav on link click
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
        });
    });
}



// this is for the AUTHENTICATION
const siemail = document.getElementById("si-email")
const sipassword = document.getElementById("si-password")
// error msgs
const usernameerror = document.getElementById('usernameerror')
const userpasserror = document.getElementById('userpass-error')
const sucssesmsg = document.getElementById('sucssesmsg')
// submit btn
const submitbtn = document.getElementById('submit-btn')

submitbtn.addEventListener('click', function(e){
   e.preventDefault()
   siemail.style.border = ""
   sipassword.style.border = ""
   usernameerror.textContent = ""
   userpasserror.textContent = ""

    let valid = true

    switch(true){
        case !siemail.value.trim().endsWith("@gmail.com") :
            siemail.style.border = "1px solid red"
            usernameerror.textContent = "Only @gmail.com allowed"
            usernameerror.style.fontSize = "0.9rem"
            usernameerror.style.color = "red"
           
            if(siemail.value.trim() === ""){
                usernameerror.textContent = "Email field is empty"
            }
            valid = false;
            break;

        case sipassword.value.trim().length < 3:
            sipassword.style.border = "1px solid red"
            userpasserror.textContent = "Password must be less than 3 chaters"
            userpasserror.style.color = "red"
          if(sipassword.value.trim() === ""){
                userpasserror.textContent = "Field is empty"
            }
            valid = false;
            break;    
    }
    switch(valid){
        case true : sucssesmsg.textContent = "Sign in Successful"
        sucssesmsg.style.color = "green"
        sucssesmsg.style.marginBottom = "0.7rem"
    }
})



// for the sign up page 
const sufirst = document.getElementById('su-first')
const sulast = document.getElementById('su-last')
const suemail = document.getElementById('su-email')
const supassword = document.getElementById('su-password')
const suconfirm = document.getElementById('su-confirm')
const checkbox = document.getElementById('checkbox')
const createbtn = document.getElementById('createbtn')

// for the errors
const sufirsterror = document.getElementById('sufirsterror')
const sulasterror = document.getElementById('sulasterror')
const suemailerror = document.getElementById('suemailerror')
const supasserror = document.getElementById('supasserror')
const suconfirmerror = document.getElementById('suconfirmerror')

createbtn.addEventListener('click', function(e){
    e.preventDefault()

    sufirsterror.textContent = ""
    sulasterror.textContent = ""
    suemailerror.textContent = ""
    supasserror.textContent = ""
    suconfirmerror.textContent = ""

    sufirst.style.border = ""
    sulast.style.border = ""
    suemail.style.border = ""
    supassword.style.border = ""
    suconfirm.style.border = ""

    let correct = true
    switch(true){
        case sufirst.value.trim() === "":
            sufirst.style.border = "1px solid red"
            sufirsterror.textContent = "Field cannot be empty"
            sufirsterror.style.color = "red"

            correct = false;
            break;
            case sulast.value.trim() === "":
                sulast.style.border = "1px solid red"
                sulasterror.textContent = "Field cannot be empty"
                sulasterror.style.color = "red"
                correct = false;
                break;
            case !suemail.value.trim().endsWith("@gmail.com"):
                suemail.style.border = "1px solid red"
                suemailerror.textContent = "Only @gmail.com allowed"
                suemailerror.style.color = "red"
                if(suemail.value.trim() === ""){
                    suemailerror.textContent = "Field cannot be empty"
                }
                correct = false
                break;

            case supassword.value.trim().length < 3:
                supasserror.textContent = "Field can not be less than 3"
                supasserror.style.color = "red"
                supassword.style.border = "1px solid red"
                if(supassword.value.trim() === ""){
                    supasserror.textContent = "Field cannot be empty"
                }
                correct = false;
                break; 

            case suconfirm.value.trim().length < 3:
                suconfirmerror.textContent = "Field can not be less than 3"
                suconfirmerror.style.color = "red"
                suconfirm.style.border = "1px solid red"
                if(suconfirm.value.trim() === ""){
                    suconfirmerror.textContent = "Field cannot be empty"
                }
                correct = false;
                break;
            case supassword.value.trim() !== suconfirm.value.trim():
                suconfirmerror.textContent = "Password does not match"
                suconfirmerror.style.color = "red"
    }
})