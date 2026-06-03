document.addEventListener("DOMContentLoaded", () => {

    // Effet machine à écrire sur le nom
    const title = document.querySelector("h1");

    if(title){

        const text = title.innerText;
        title.innerText = "";

        let i = 0;

        function writeText(){

            if(i < text.length){

                title.innerText += text.charAt(i);
                i++;

                setTimeout(writeText, 80);

            }
        }

        writeText();
    }

    // Animation des sections au scroll
    const elements = document.querySelectorAll(
        "section, .card, .skill, .interest"
    );

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach((entry)=>{

            if(entry.isIntersecting){

                entry.classList;
                entry.target.classList.add("show");

            }

        });

    }, {
        threshold:0.2
    });

    elements.forEach((element)=>{

        element.classList.add("hidden");
        observer.observe(element);

    });

    // Animation des langues
    const progressBars = document.querySelectorAll(".progress");

    progressBars.forEach((bar)=>{

        const finalWidth = bar.style.width;

        bar.style.width = "0";

        setTimeout(()=>{

            bar.style.width = finalWidth;

        },700);

    });

});