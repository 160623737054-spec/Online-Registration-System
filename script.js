function registerUser(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let phone = document.getElementById("phone").value;

    if (name && email && password && phone) {
        alert("Registration Successful!");
    } else {
        alert("Please fill all fields.");
    }
}
