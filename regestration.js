// generate a simple math for captcha
let val1 = Math.floor(Math.random()*10)
let val2 = Math.floor(Math.random()*10)
let answer = val1 + val2

// dispaly the question immediatly 
document.getElementById('question').innerText=`${val1} + ${val2} = ? `

// function to show or hide the password 
function toggleVisibility(fieldId) {
    const field = document.getElementById(fieldId);
    field.type = (field.type === "password") ? "text" : "password";
    
}
// validation logic
function validate() {
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const pass = document.getElementById('password').value;
    const conf = document.getElementById('confirmPassword').value;
    const captcha = document.getElementById('captchaInput').value;
    const btn = document.getElementById('submitBtn');

    // requirements
    // 1.all fields have text
    // 2. password match
    // 3.captcha answer is correct.

    const allFields = email && phone && pass && conf && captcha;
    const match = (pass === conf)
    const captchaCorrect = (parseInt(captcha)=== answer);
     if (allFields&&match&&captchaCorrect) {
        btn.disabled = false;
        
     } else { 
        btn.disabled=true;
        
     }
    
}