let speed = 0;
let fuel = 75;
let activeMode = "TOUR";
let driveInterval = null;

function changeMode(mode) {
    activeMode = mode.toUpperCase();

    document.getElementById("modeDisplay").textContent =
        activeMode;
}

function startDrive() {

    if (driveInterval !== null) return;

    driveInterval = setInterval(function () {

        let acceleration = 2;

        if (activeMode === "SPORT") {
            acceleration = 4;
        }

        if (activeMode === "SNOW/ICE") {
            acceleration = 1;
        }

        speed = Math.min(speed + acceleration, 120);

        let rpm = Math.min(speed / 20, 7);

        fuel = Math.max(fuel - 0.1, 0);

        document.getElementById("speedDisplay").textContent =
            speed;

        document.getElementById("rpmDisplay").textContent =
            rpm.toFixed(1);

        document.getElementById("fuelDisplay").textContent =
            Math.round(fuel) + "%";

        if (speed >= 120 || fuel <= 0) {
            clearInterval(driveInterval);
            driveInterval = null;
        }

    }, 300);
}

function stopDrive() {

    
    clearInterval(driveInterval);
    driveInterval = null;

    speed = 0;

    document.getElementById("speedDisplay").textContent = "00";

    document.getElementById("rpmDisplay").textContent = "0.0";
}



document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (contactForm && formMessage) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const firstName = document.getElementById("firstName").value;

            formMessage.textContent =
                "Thank you, " + firstName + "! Your demo inquiry was successful.";

            contactForm.reset();

        });

    }

});
