
// Мобильное меню
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
    menuBtn.textContent = navbar.classList.contains("active") ? "✕" : "☰";
});

// Закрытие меню после нажатия на ссылку
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// Кнопка прокрутки наверх
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        topBtn.classList.add("show");
    } else {
        topBtn.classList.remove("show");
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Минимальная дата бронирования — сегодня
const dateInput = document.getElementById("date");

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;

// Форма бронирования
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const date = dateInput.value;
    const guests = document.getElementById("guests").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !phone || !date || !guests) {
        formMessage.textContent = "Пожалуйста, заполните все обязательные поля.";
        return;
    }

    // Формируем заявку для WhatsApp
    const whatsappNumber = "992XXXXXXXXX";

    const text = `Здравствуйте! Хочу забронировать отдых в Puli Sangin.

Имя: ${name}
Телефон: ${phone}
Дата: ${date}
Количество гостей: ${guests}
Пожелания: ${message}`;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    formMessage.textContent =
        "Сейчас откроется WhatsApp для отправки вашей заявки.";

    window.open(whatsappURL, "_blank");

    bookingForm.reset();
    dateInput.min = localToday;
});

// Анимация появления элементов
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".section-title, .about-grid, .service-card, .price-card, .contact-item"
).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});

// Галерея — увеличение фотографий
document.querySelectorAll(".gallery-grid img").forEach(img => {
    img.addEventListener("click", () => {
        const overlay = document.createElement("div");

        overlay.className = "image-overlay";

        const largeImage = document.createElement("img");
        largeImage.src = img.src;
        largeImage.alt = img.alt;

        overlay.appendChild(largeImage);
        document.body.appendChild(overlay);

        overlay.addEventListener("click", () => {
            overlay.remove();
        });
    });
});
