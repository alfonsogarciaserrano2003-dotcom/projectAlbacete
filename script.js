
// fact of the day (index.html) 
// When the button is clicked, show a random fact from a list.

const factButton = document.getElementById("fact-button");
const factText = document.getElementById("fact-text");

if (factButton) {                          // only runs if the button exists
    const facts = [
        "The name Albacete comes from the Arabic Al-Basit, which means \"the plain\".",
        "Albacete is the largest city in Castilla-La Mancha.",
        "The city is nicknamed the \"New York of La Mancha\" and the \"City of Cutlery\".",
        "The Feria de Albacete started in 1710, when King Philip V gave the town a royal fair.",
        "Locals call the fairground \"La Sartén\", which means \"the frying pan\"."
    ];

    factButton.addEventListener("click", function () {
        // Math.random() gives a number from 0 to 0.99...
        // multiplied by the list length and rounded down, it gives a valid position.
        const position = Math.floor(Math.random() * facts.length);
        factText.textContent = facts[position];
    });
}


// feria countdown (events.html) 
// Show how many days are left until 7 September.

const countdown = document.getElementById("countdown");

if (countdown) {
    const today = new Date();
    let year = today.getFullYear();

    // In JavaScript months start at 0, so September is month number 8.
    let feria = new Date(year, 8, 7);

    // If 7 September has already passed this year, use next year.
    if (feria < today) {
        feria = new Date(year + 1, 8, 7);
    }

    // Dates are subtracted in milliseconds. One day = 1000 * 60 * 60 * 24 ms.
    const msPerDay = 1000 * 60 * 60 * 24;
    const daysLeft = Math.ceil((feria - today) / msPerDay);

    countdown.textContent = "Only " + daysLeft + " days until the next the Feria!";
}


// contact form check (contact.html) 
// Check the fields when the form is sent and show a message.

const form = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();      // stops the page from reloading

        const name = document.getElementById("name").value.trim();  
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "") {
            formMessage.textContent = "Please write your name.";
            formMessage.className = "error";           // uses the .error rule from the CSS
        } else if (!email.includes("@")) {
            formMessage.textContent = "Please write a valid email address.";
            formMessage.className = "error";
        } else if (message.length < 10) {
            formMessage.textContent = "Your message must have at least 10 characters.";
            formMessage.className = "error";
        } else {
            formMessage.textContent = "Thank you, " + name + "! We will answer you soon.";
            formMessage.className = "success";         // uses the .success rule
            form.reset();                              // empties the form
        }
    });
}
