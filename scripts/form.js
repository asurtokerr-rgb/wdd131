const short = document.querySelector("#lastModified");
const year = document.querySelector("#currentyear");
const form = document.querySelector("form")

const today = new Date();

document.getElementById("lastModified").textContent = document.lastModified;


year.innerHTML = `©<span class="highlight">${today.getFullYear()}</span>`;

// array for option


const products = [
    {
        id: "fc-1888",
        name: "flux capacitor",
        averagerating: 4.5
    },
    {
        id: "fc-2050",
        name: "power laces",
        averagerating: 4.7
    },
    {
        id: "fs-1987",
        name: "time circuits",
        averagerating: 3.5
    },
    {
        id: "ac-2000",
        name: "low voltage reactor",
        averagerating: 3.9
    },
    {
        id: "jj-1969",
        name: "warp equalizer",
        averagerating: 5.0
    }
];
if (form) {
    products.forEach(product => {
        let pro = document.createElement("option");
        pro.textContent = product.name.charAt(0).toUpperCase() + product.name.slice(1);
        pro.setAttribute("name", product.name);
        pro.setAttribute("id", product.id);
        pro.setAttribute("value", product.averagerating);

        document.getElementById("product").appendChild(pro);
    });
};



const subButton = document.querySelector(".button");
const review = document.querySelector("h3");
let numSub = Number(localStorage.getItem('formSubmitted')) || 0;

if (form) {
    subButton.addEventListener('click', function () {
        numSub++;
        localStorage.setItem('formSubmitted', numSub)
    });
};

if (numSub != 0 && review) {
    document.querySelector(".number").textContent = `You sent ${numSub} already`;
};


