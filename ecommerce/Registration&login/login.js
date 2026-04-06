document.getElementById("formContainer").addEventListener("submit", function data(e){
    e.preventDefault();
    let email = document.getElementById("mail").value;
    let password = document.getElementById("pw").value;
    console.log(email);
    console.log(password);
    let userData = JSON.parse(localStorage.getItem("userData"))
    console.log(userData);
    if (userData.email == email && userData.password == password){
        window.location.href = "../Home/home.html"
    }else{
        alert("Enter valid credentials!!");
        window.location.reload()
    }
})