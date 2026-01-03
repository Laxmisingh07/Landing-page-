document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("successMessage").innerText =
        "Registration Successful! We will contact you soon.";
});
