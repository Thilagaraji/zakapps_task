// IMAGE CHANGE
function changeImage(element) {
    document.getElementById("bigImage").src = element.src;
}

// URL PARAMETERS
const params = new URLSearchParams(window.location.search);

// DATA
const p_name = params.get("name");
const p_price = params.get("price");
const productOldPrice = params.get("oldprice");
const productimg = params.get("image");
const reviews = params.get("reviews");

// CHANGE DETAILS
if (p_name) {
    document.querySelector(".product-right h1").innerText = p_name;
}

if (p_price) {
    document.querySelector(".new-price").innerText = "$" + p_price;
}

if (productOldPrice) {
    document.querySelector(".old-price").innerText = "$" + productOldPrice;
}

if (reviews) {
    document.querySelector(".rating span").innerText =
        reviews + " Reviews";
}

if (productimg) {

    document.getElementById("bigImage").srimg;

    document.querySelectorAll(".small-images img").forEach((img) => {
        img.srimg;
    });
}

// count
let cart = localStorage.getItem("cartCount") || 0;

const cartCount = document.getElementById("cart-count");

if (cartCount) {
    cartCount.innerText = cart;
}

//add to cart
function addToCart() {

    cart++;

    localStorage.setItem("cartCount", cart);

    if (cartCount) {
        cartCount.innerText = cart;
    }
}
//buynow
function buyNow() {
    window.location.href = "order.html";
}

// FILTER BUTTON
const filterbtn = document.querySelector(".filter-btn");
const filterbox = document.getElementById("filterBox");

if (filterbtn) {

    filterbtn.onclick = () => {
        filterBox.classList.toggle("show-filter");
    };
}

// SORT
const sortSelect = document.getElementById("sortSelect");

if (sortSelect) {

    sortSelect.addEventListener("change", function () {

        let container = document.querySelector(".product-container");

        let products = Array.from(
            document.querySelectorAll(".product-data")
        );

        products.sort((a, b) => {

            let nameA = a.querySelector("h4").innerText.toLowerCase();

            let nameB = b.querySelector("h4").innerText.toLowerCase();

            let priceA = parseFloat(
                a.querySelector("p").innerText.replace("$", "")
            );

            let priceB = parseFloat(
                b.querySelector("p").innerText.replace("$", "")
            );

            if (this.value === "az") {
                return nameA.localeCompare(nameB);
            }

            if (this.value === "za") {
                return nameB.localeCompare(nameA);
            }

            if (this.value === "low") {
                return priceA - priceB;
            }

            if (this.value === "high") {
                return priceB - priceA;
            }
        });

        products.forEach(product => {
            container.appendChild(product);
        });

    });
}

// filtered

const ratefilters = document.querySelectorAll(".rating-filter");

const productfilters = document.querySelectorAll(".product-filter");

function filterProducts() {

    const selectedRatings = Array.from(ratingFilters)
        .filter(cb => cb.checked)
        .map(cb => cb.value);

    const selectedProducts = Arrayffrom(productFilters)
        .filter(cb => cb.checked)
        .map(cb => cb.value);

    const allProducts = document.querySelectorAll(".product-data");

    allProducts.forEach(product => {

        const p_name =
            product.querySelector("h4").innerText;

        let rating = 4;

        let ratingMatch = true;
        let productMatch = true;

        if (selectedRatings.length > 0) {

            ratingMatch = selectedRatings.some(r =>
                rating >= parseInt(r)
            );
        }

        if (selectedProducts.length > 0) {

            productMatch = selectedProducts.some(p =>
                p_name.includes(p)
            );
        }

        if (ratingMatch && productMatch) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });
}

// FILTER EVENTS
ratingFilters.forEach(cb => {
    cb.addEventListener("change", filterProducts); f
});

productFilters.forEach(cb => {
    cb.addEventListener("change", filterProducts);
});