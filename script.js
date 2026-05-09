/* ================= OVERVIEW & MENU TAB ================= */

const overviewTab =
document.querySelector(".overview-tab");

const menuTab =
document.querySelector(".menu-tab");

const restaurantDetails =
document.querySelector(".restaurant-details");

const menuDetails =
document.querySelector(".menu-details");

/* CHECK ELEMENT EXISTS */

if(
    overviewTab &&
    menuTab 
){

    /* OVERVIEW CLICK */

    overviewTab.addEventListener("click", () => {

        overviewTab.classList.add("active-tab");
        menuTab.classList.remove("active-tab");

        restaurantDetails.style.display = "flex";
        menuDetails.style.display = "none";

        /* HIDE MENU */

        menuDetails.style.display = "none";

    });

    /* MENU CLICK */

    menuTab.addEventListener("click", () => {

        menuTab.classList.add("active-tab");
        overviewTab.classList.remove("active-tab");

        restaurantDetails.style.display = "none";
        menuDetails.style.display = "block";

    });

}


/* ================= PAYMENT DROPDOWN ================= */

const paymentToggle =
document.getElementById("paymentToggle");

const paymentOptions =
document.getElementById("paymentOptions");

if(paymentToggle && paymentOptions){

    paymentToggle.addEventListener("click", () => {

        if(paymentOptions.style.display === "flex"){

            paymentOptions.style.display = "none";

        }else{

            paymentOptions.style.display = "flex";

        }

    });

}


/* ================= CREDIT CARD ================= */

const creditCardOption =
document.getElementById("creditCardOption");

const creditCardForm =
document.getElementById("creditCardForm");

const paymentImage =
document.getElementById("paymentImage");

const paymentContent =
document.querySelector(".payment-content");

if(
    creditCardOption &&
    creditCardForm &&
    paymentImage &&
    paymentContent &&
    paymentOptions
){

    creditCardOption.addEventListener("change", () => {

        /* HIDE PAYMENT OPTIONS */

        paymentOptions.style.display = "none";

        /* SHOW IMAGE */

        paymentImage.style.display = "block";

        /* SHOW FORM */

        creditCardForm.style.display = "flex";

        /* CONTENT WIDTH */

        paymentContent.style.width = "62%";

    });

}

const submitBtn = document.getElementById("submitBtn");
const successMessage = document.getElementById("successMessage");

if(submitBtn){

submitBtn.addEventListener("click", () => {

    const name = document.getElementById("name").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if(name === "" || mobile === "" || email === "" || message === ""){

        alert("Please fill all the fields");

        return;
    }

    submitBtn.style.display = "none";

    successMessage.style.display = "block";

    setTimeout(() => {
        window.location.href = "index.html";
    }, 2000);

});

}

const wishlistHearts =
document.querySelectorAll(".wishlist-heart");

wishlistHearts.forEach((heart) => {

    heart.addEventListener("click", () => {

        // HEART FILL
        heart.classList.remove("fa-regular");
        heart.classList.add("fa-solid");

        // CARD
        const foodCard =
        heart.closest(".food-card");

        // GET DATA
        const name =
        foodCard.querySelector(".food-name").innerText;

        const image =
        foodCard.querySelector("img").src;

        const price =
        foodCard.querySelector(".food-price-value").innerText;

        // OBJECT
        const item = {
            name,
            image,
            price
        };

        // STORAGE
        let wishlist =
        JSON.parse(localStorage.getItem("wishlist")) || [];

        // DUPLICATE CHECK
        const exists =
        wishlist.find(food => food.name === item.name);

        if(!exists){

            wishlist.push(item);

            localStorage.setItem(
                "wishlist",
                JSON.stringify(wishlist)
            );

        }

    });

});