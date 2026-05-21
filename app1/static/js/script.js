window.addEventListener("scroll", function(){

    let navbar = document.querySelector(".custom-navbar");

    navbar.classList.toggle("sticky", window.scrollY > 20);

});






const form = document.getElementById("contactForm");

form.addEventListener("submit", async function(e){

    e.preventDefault();

    const formData = new FormData(form);

    try{

        const response = await fetch(
            "https://api.web3forms.com/submit",
            {
                method: "POST",
                body: formData
            }
        );

        const result = await response.json();

        if(result.success){

            alert("Message Sent Successfully!");

            form.reset();
        }
        else{

            alert("Failed To Send Message!");
        }

    }catch(error){

        alert("Something Went Wrong!");
    }

});


function revealSections(){

    let reveals = document.querySelectorAll(".reveal");

    reveals.forEach(section => {

        let windowHeight = window.innerHeight;

        let revealTop = section.getBoundingClientRect().top;

        let revealPoint = 120;

        if(revealTop < windowHeight - revealPoint){

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();