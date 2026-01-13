// 1.Call Stack & Event Loop
console.log("Start");

setTimeout(() => {
    console.log("Async Task");
}, 0);

console.log("End");

// 2 Callback Queue
setTimeout(() => {
    console.log("Ad Loaded");
}, 0);

console.log("Main Content Loaded");

// 3 JSON.parse()
let response = '{"id":101,"name":"Laptop","price":50000}';

let obj = JSON.parse(response);

console.log(obj.name); // Laptop

// 4. JSON.stringify()
let user = {
    username: "admin",
    role: "manager",
};

let jsonString = JSON.stringify(user);

localStorage.setItem("user", jsonString);

// 5. Array forEach 
let users = ["Akshata", "Riya", "Neha"];

users.forEach((user) => {
    console.log("Welcome " + user);
});

//  6.
let prices = [1000, 2000, 3000];

let discountedPrices = prices.map((price) => {
  return price - price * 0.1;
});

console.log(discountedPrices);

// 7.
let products = [
    { name: "Phone", inStock: true },
    { name: "Laptop", inStock: false },
    { name: "Tablet", inStock: true },
];

let availableProducts = products.filter((p) => p.inStock === true);

console.log(availableProducts);

// 8. reduce() 
let cart = [500, 1500, 2000];

let total = cart.reduce((sum, price) => {
    return sum + price;
}, 0);

console.log(total);

// 9. Function Declaration vs Arrow Function
function calculateGST(price) {
  return price * 0.18;
}

const calculateGSTArrow = (price) => price * 0.18;

// 10. Closures – Secure Counter
function counter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

let myCounter = counter();

console.log(myCounter()); // 1
console.log(myCounter()); // 2

// 11. Callback Function – Login Validation
function login(username, callback) {
    if (username === "admin") {
        callback("Login Successful");
    } else {
        callback("Invalid User");
    }
    }

    login("admin", function (message) {
        console.log(message);
    });

// 12. Callback Hell – Payment Processing
function validateUser() {
    return new Promise((resolve) => {
    console.log("User validated");
    resolve();
    });
}

function processPayment() {
    return new Promise((resolve) => {
        console.log("Payment processed");
        resolve();
    });
}

function generateInvoice() {
    return new Promise((resolve) => {
        console.log("Invoice generated");
        resolve();
    });
}

validateUser()
    .then(processPayment)
    .then(generateInvoice)
    .then(() => {
        console.log("All steps completed");
    })
    .catch((error) => {
        console.log(error);
    });

async function paymentFlow() {
try {
    await validateUser();
    await processPayment();
    await generateInvoice();
    console.log("All steps completed");
} catch (error) {
    console.log(error);
    }
}
paymentFlow();

// 13. Promises & async/await
let url = "https://jsonplaceholder.typicode.com/posts/1";

fetch(url)
    .then((response) => response.json())
    .then((data) => {
    console.log(data);
    })
    .catch((error) => {
    console.log(error);
});

async function getData() {
    try {
        let response = await fetch(url);
        let data = await response.json();
        console.log(data);
    } catch (error) {
    console.log(error);
    }
}

getData();

// 14. DOM Manipulation – Add List Item
document.addEventListener("DOMContentLoaded", function () {
    let button = document.getElementById("addBtn");
    let ul = document.getElementById("list");

    button.addEventListener("click", function () {
        let li = document.createElement("li");
        li.textContent = "New Item";
        ul.appendChild(li);
    });
});

// 15. Event Listener – Form Validation
document.addEventListener("DOMContentLoaded", function () {
    let form = document.getElementById("myForm");
    let input = document.getElementById("name");
    let error = document.getElementById("error");

    form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (input.value === "") {
        error.textContent = "Input is required";
        error.style.color = "red";
    } else {
        error.textContent = "";
        alert("Form submitted");
    }
    });
});
