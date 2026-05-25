const contactForm =
document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",
function(event){

event.preventDefault();

const name =
document.getElementById("name").value;

const email =
document.getElementById("email").value;

const message =
document.getElementById("message").value;

const formMessage =
document.getElementById("formMessage");

if(name === "" ||
email === "" ||
message === ""){

formMessage.style.color = "red";

formMessage.textContent =
"Please fill all fields";

return;
}

if(!email.includes("@")){

formMessage.style.color = "red";

formMessage.textContent =
"Enter valid email";

return;
}

formMessage.style.color = "green";

formMessage.textContent =
"Message Sent Successfully!";

contactForm.reset();

});

}

/* additional features can be added here in the future */

// Scroll Animation

const hiddenElements =
document.querySelectorAll(".card, .service-card, .about-text");

window.addEventListener("scroll", () => {

  hiddenElements.forEach((el) => {

    const elementTop =
    el.getBoundingClientRect().top;

    if(elementTop < window.innerHeight - 100){

      el.classList.add("show");

    }

  });

});

hiddenElements.forEach((el)=>{
  el.classList.add("hidden");
});


// Contact Form Validation

const contactForm =
document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",
function(event){

event.preventDefault();

const name =
document.getElementById("name").value;

const email =
document.getElementById("email").value;

const message =
document.getElementById("message").value;

const formMessage =
document.getElementById("formMessage");

if(name === "" ||
email === "" ||
message === ""){

formMessage.style.color = "red";

formMessage.textContent =
"Please fill all fields";

return;
}

if(!email.includes("@")){

formMessage.style.color = "red";

formMessage.textContent =
"Enter valid email";

return;
}

formMessage.style.color = "green";

formMessage.textContent =
"Message Sent Successfully!";

contactForm.reset();

});

}