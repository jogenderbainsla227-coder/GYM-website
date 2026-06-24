
function nav() {
    document.getElementById("openbtn").style.width = "140px";
    document.getElementById("closenav").style.display = "flex";
    document.getElementById("tum").style.display = "none";

}
function closenav() {
    document.getElementById("openbtn").style.width = "0px";
    document.getElementById("closenav").style.display = "none";
    document.getElementById("tum").style.display = "flex";
}




let slideIndex = 0;
function showSlides() {
    let slides = document.querySelectorAll('.hero-slider img');
    if (!slides || slides.length === 0) return;

    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
    }
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    slides[slideIndex -1].classList.add('active');
    setTimeout(showSlides, 3000);
}

document.getElementById('joinNow')?.addEventListener('click', function () {
    alert('Redirecting to membership signup page...');
});

let testimonialIndex = 0;
function showTestimonials() {
    let testimonials = document.querySelectorAll('.testimonial');
    if (!testimonials || testimonials.length === 0) return;

    for (let i = 0; i < testimonials.length; i++) {
        testimonials[i].style.display = 'none';
    }
    testimonialIndex++;
    if (testimonialIndex > testimonials.length) {
        testimonialIndex = 1;
    }
    testimonials[testimonialIndex - 1].style.display = 'block';
    setTimeout(showTestimonials, 2000);
}

const themeToggle = document.createElement('button');
themeToggle.textContent = 'Toggle Dark Mode';
themeToggle.style.position = ' fixed';
themeToggle.style.top = '20px';
themeToggle.style.right = '20px';
document.body.appendChild(themeToggle);

let isDarkMode = false;

themeToggle.addEventListener('click', function () {
    isDarkMode = !isDarkMode;
    if (isDarkMode) {
        document.body.style.backgroundColor = '#333';
        document.body.style.color = '#fff';
        themeToggle.textContent = 'Toggle Light Mode';
    } else {
        document.body.style.backgroundColor = '#fff';
        document.body.style.color = '#000';
        themeToggle.textContent = 'Toggle Dark Mode';
    }
});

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






window.onload = function () {
    showSlides();
    showTestimonials();
};


let data = [];
let currentIndex = null;

document.getElementById('dataform').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('name').value;
    const age = document.getElementById('age').value;

    data.push({ name, age });
    document.getElementById('dataform').reset();
    renderTable();
});

function renderTable() {
    const tbody = document.querySelector('#dataTable tbody');
    tbody.innerHTML = '';
    data.forEach((items, index) => {

        let snum = index + 1;
        const row = document.createElement('tr');
        row.innerHTML = `
        <td>${snum}</td>
        <td>${items.name}</td>
        <td>${items.age}</td>
        
            `;
        tbody.appendChild(row);

    });

}

function editItem(index) {
    const item = data[index];

    document.getElementById('name').value = item.name;

    document.getElementById('age').value = item.age;

    currentIndex = index;
}
function deleteItem(index) {
    data.splice(index, 1);
    currentIndex = null;
    renderTable();
}