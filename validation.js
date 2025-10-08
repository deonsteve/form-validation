document.addEventListener("DOMContentLoaded",()=>{
    const form=document.getElementById("myform");
    const email=document.getElementById("email");
    const password=document.getElementById("password");
    const username=document.getElementById("username");
    const emailfeedback=document.getElementById("emailfeedback");
    const passwordfeedback=document.getElementById("passwordfeedback");
    const userfeedback=document.getElementById("userfeedback");
     
    email.addEventListener("input",()=>{
        if(email.validity.valid){
            emailfeedback.textContent="valid email";
            emailfeedback.className="valid";
        }else{
            emailfeedback.textContent="plz enter a valid email address";
            emailfeedback.className="error";
        }
    });
    password.addEventListener("input",()=>{
        if(password.value.length>=8){
            passwordfeedback.textContent="password is storng";
            passwordfeedback.className="valid";
        }else{
            passwordfeedback.textContent="passwoed must be atleast 8 charecter long";
            passwordfeedback.className="error";
        }
    });
   username.addEventListener("input",()=>{username.value.length>=3
        if(username.value.length>=3){
            usernamefeedback.textContent="username looks good";
            usernamefeedback.className="valid";
        }else{
            usernamefeedback.textContent="username must be atleast 3 character long";
            usernamefeedback.className="error";
        }
    });username.value.length>=3
    form.addEventListener("submit",()=>{
        if(!email.validity.value||password.value.length>=8||username.value.length>=3){
            Event.preventDefault();
            alert("please fill the form correctly before submitting")
        }
    });
});
