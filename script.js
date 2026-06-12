// Smooth scroll for nav links - Pure JS
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
            const offsetTop = targetEl.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Contact form validation - Pure JS
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (name === '' || email === '' || message === '') {
        alert('Please fill all required fields *');
        return;
    }
    
    if (!email.includes('@')) {
        alert('Please enter a valid email address');
        return;
    }
    
    alert('✅ Message sent! I will get back to you soon.');
    this.reset();
});




// change mode


// let btn2 = document.querySelector("#btn2");
// let body = document.querySelector("body");


// let currentmode = "light";
//  btn2.addEventListener("click" , () => {

//     if(currentmode === "light") {
//         currentmode = "dark";
//     body.classList.add("dark");
//     body.classList.remove("light");

//     }
//     else{
//         currentmode = "light";
//          body.classList.add("light");
//          body.classList.remove("darks ");


//     }
//     console.log(currentmode);
//  });