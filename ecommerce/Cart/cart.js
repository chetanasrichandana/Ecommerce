document.addEventListener("DOMContentLoaded", ()=>{
    displayCart();
});
function displayCart(){
    let cartContent = document.getElementById("cartContent");
    let totalPrice = document.getElementById("totalPrice");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    console.log(cartContent);
    console.log(totalPrice);
    console.log(cart);
    
    cartContent.innerHTML = "";
    let totalBill = 0;

    if (cart.length == 0){
        cartContent.innerHTML = `<p>Yor cart is empty!! Start Shopping :)</p>`;
        totalPrice.innerHTML = "";
    }else{
        cart.map((v, i)=>{
            totalBill += v.price;
            let newElement = document.createElement("div");
            newElement.setAttribute("class", "product-info");
            newElement.innerHTML = `

            
            <div id="container">
            <div id="part1">
            <div id="box1"><img src="${v.thumbnail}"/></div>
            <div id="box2">
            <h2>${v.title}</h2>
            <p><span>Description:</span>${v.description}</p>
            <p><span>In Stock:</span>${v.stock}</p>
            <p><span id="price">Price: </span>₹${Math.ceil(v.price)*90}</p>
            <button id = "remove" onclick = "removeFromCart(${i})"> Remove</button>
            </div>
            </div>
            </div>
            `

            cartContent.append(newElement);
        });
        totalPrice.innerHTML = `<h3>Total amount is:  ${Math.floor(totalBill)*90}</h3>`;
    }

}
function removeFromCart(index){
    console.log(index);
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify((cart)));
    window.location.reload();
}