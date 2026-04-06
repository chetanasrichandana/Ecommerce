document.getElementById("formContainer").addEventListener("submit",function data(e){
    e.preventDefault();
    console.log("form submitted");
    

    let name=document.getElementById("name").value
    let email=document.getElementById("mail").value
    let password=document.getElementById("pw").value
    let mobile=document.getElementById("phno").value
    console.log(name,email,password,mobile);
    

    let formData={
        name:name,
        email:email,
        password:password,
        mobile:mobile,

    };
    localStorage.setItem("userData",JSON.stringify(formData))
    // window.location.href="./login.html"
    
    
})