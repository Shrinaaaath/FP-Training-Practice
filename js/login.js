
function showError(input, message) {
    var error = input.nextElementSibling;
    if (!error || !error.classList.contains("error-msg")) {
        error = document.createElement("p");
        error.className = "error-msg";
        error.style.color = "red";
        error.style.fontSize = "0.9em";
        input.insertAdjacentElement("afterend", error);
    }
    error.textContent = message;
}

function clearErrors(form) {
    form.querySelectorAll(".error-msg").forEach(function (e) {
        e.remove();
    });
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

var countries = [
    "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia",
    "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium",
    "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria",
    "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad",
    "Chile", "China", "Colombia", "Comoros", "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic",
    "Denmark", "Djibouti", "Dominica", "Dominican Republic", "DR Congo", "Ecuador", "Egypt", "El Salvador",
    "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon",
    "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana",
    "Haiti", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy",
    "Ivory Coast", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos",
    "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar",
    "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico",
    "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia",
    "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia",
    "Norway", "Oman", "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru",
    "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis",
    "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe",
    "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia",
    "Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan",
    "Suriname", "Sweden", "Switzerland", "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste",
    "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine",
    "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City",
    "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"
];

var countryList = document.getElementById("country-list");
countries.forEach(function (c) {
    var option = document.createElement("option");
    option.value = c;
    countryList.appendChild(option);
});

function isValidCountry(value) {
    return countries.some(function (c) {
        return c.toLowerCase() === value.toLowerCase();
    });
}

document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors(this);

    var email = document.getElementById("login-email");
    var password = document.getElementById("login-password");
    var valid = true;

    if (email.value.trim() === "") {
        showError(email, "Email is required.");
        valid = false;
    } else if (!isValidEmail(email.value.trim())) {
        showError(email, "Enter a valid email address.");
        valid = false;
    }

    if (password.value === "") {
        showError(password, "Password is required.");
        valid = false;
    } else if (password.value.length < 6) {
        showError(password, "Password must be at least 6 characters.");
        valid = false;
    }

    if (valid) {
        var user = getUsers().find(function (u) {
            return u.email === email.value.trim().toLowerCase() && u.password === password.value;
        });

        if (!user) {
            showError(password, "Invalid email or password.");
            return;
        }

        // remember who is logged in (without the password)
        localStorage.setItem("currentUser", JSON.stringify({
            name: user.name,
            email: user.email,
            country: user.country,
            loggedInAt: new Date().toISOString()
        }));

        alert("Login successful!");
        this.reset();
        showStoredData();
    }
});

document.getElementById("signup-form").addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors(this);

    var name = document.getElementById("signup-name");
    var email = document.getElementById("signup-email");
    var country = document.getElementById("signup-country");
    var password = document.getElementById("signup-password");
    var valid = true;

    if (name.value.trim() === "") {
        showError(name, "Full name is required.");
        valid = false;
    }

    if (email.value.trim() === "") {
        showError(email, "Email is required.");
        valid = false;
    } else if (!isValidEmail(email.value.trim())) {
        showError(email, "Enter a valid email address.");
        valid = false;
    }

    if (country.value.trim() === "") {
        showError(country, "Country is required.");
        valid = false;
    } else if (!isValidCountry(country.value.trim())) {
        showError(country, "Enter a valid country name.");
        valid = false;
    }

    if (password.value === "") {
        showError(password, "Password is required.");
        valid = false;
    } else if (password.value.length < 6) {
        showError(password, "Password must be at least 6 characters.");
        valid = false;
    }

    if (valid) {
        var users = getUsers();
        var newEmail = email.value.trim().toLowerCase();

        if (users.some(function (u) { return u.email === newEmail; })) {
            showError(email, "This email is already registered.");
            return;
        }

        users.push({
            name: name.value.trim(),
            email: newEmail,
            country: country.value.trim(),
            password: password.value,
            createdAt: new Date().toISOString()
        });
        localStorage.setItem("users", JSON.stringify(users));

        alert("Account created successfully!");
        this.reset();
        showStoredData();
    }
});


function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function showStoredData() {
    var data = {
        users: getUsers(),
        currentUser: JSON.parse(localStorage.getItem("currentUser"))
    };
    document.getElementById("stored-data").textContent = JSON.stringify(data, null, 2);
}

document.getElementById("clear-data").addEventListener("click", function () {
    localStorage.removeItem("users");
    localStorage.removeItem("currentUser");
    showStoredData();
});

showStoredData();
