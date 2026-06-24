function openForm(itemName) {
    document.getElementById("myForm").style.display = "block";
    document.getElementById("trainerName").textContent = "" + itemName;
}

function closeForm() {
    document.getElementById("myForm").style.display = "none";
}


function nav() {
    document.getElementById("openbtn").style.width = "160px";
    document.getElementById("closenav").style.display = "flex";
    document.getElementById("tum").style.display = "none";

}
function closenav() {
    document.getElementById("openbtn").style.width = "0px";
    document.getElementById("closenav").style.display = "none";
    document.getElementById("tum").style.display = "flex";
}

function openModal(plan) {
    document.getElementById('myModal').style.display = "block";
    document.getElementById('modalTitle').textContent = plan + " Facilities";
    let description = "";
    if (plan === "3 Month Plan") {
        description = "Access to gym equipment, group classes, and basic locker facilities.";
    } else if (plan === "6 Month Plan") {
        description = "All features of the 3-month plan plus personal training session and nutritional guidance.";
    } else if (plan === "12 Month Plan") {
        description = "All features of the 6-month plan plus unlimited personal training, premium locker access, and exclusive member events.";
    }
    document.getElementById('modalDescription').textContent = description;
}

function closeModal() {
    document.getElementById('myModal').style.display = "none";
}

window.onclick = function(event) {
    if (event.target == document.getElementById('myModal')) {
        document.getElementById('myModal').style.display = "none";
    }
}


const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.textContent = '↑ Top';
scrollToTopBtn.style.position = 'fixed';
scrollToTopBtn.style.bottom = '20px';
scrollToTopBtn.style.right = '20px';
scrollToTopBtn.style.display = 'none';
document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', function () {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'block';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


document.getElementById('contactForm')?.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
    }

    if (!isValidEmail(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    console.log('Form submitted! (Check console for data)');
    alert('Form submitted! (Check console for data)');
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


function search() {
    let input, name, i;
    input = document.getElementById("input").value.toUpperCase();
    item = document.getElementsByClassName("image1");

    for (i = 0; i < item.length; i++) {
        name = item[i].getElementsByTagName("h2")[0].innerText.toUpperCase();
        if (name.indexOf(input) > -1) {
            item[i].style.display = "block";
            item[i].scrollIntoView({ behavior: "smooth", block: "start" });


        } else {
            item[i].style.display = "none";


        }
        if (input == "") {
            let a = document.getElementById("input");
            a.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }

}

