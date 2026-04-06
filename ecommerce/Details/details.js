document.addEventListener("DOMContentLoaded",()=>{
    let productDetails=document.getElementById("productDetails")
    let allproducts=JSON.parse(localStorage.getItem("allproducts"))
    let productId=localStorage.getItem("productId")
    
    // let reviews=JSON.parse(localStorage.getItem("reviews"))
    console.log(productDetails);
    console.log(allproducts);
    console.log(productId);
    // console.log(reviews);
    
    if (allproducts&&productId){
        let selectedProduct=allproducts.find((v)=>{
            return v.id==productId;
        });
        if(selectedProduct){
            productDetails.innerHTML=
            `<main>
            <div id="container">
            <div id="part1">
            <div id="box1"><img src="${selectedProduct.thumbnail}"/></div>
            <div id="box2">
            <h2>${selectedProduct.title}</h2>
            <p><span>Brand:</span>${selectedProduct.brand}</p>
            <p><span>Description:</span>${selectedProduct.description}</p>
            <p><span id="price">Price:</span>₹ ${Math.ceil(selectedProduct.price)*90}</p>
            <button id="addToCart">Add to Cart</button>
            <button id="BackToHome">Back to home</button>
            </div>
            </div>
            <div id="part2">
            <h2>Customer Reviews</h2>
            <p>${selectedProduct.reviews.map(v => 
            ` <h4>${"❤️".repeat(v.rating)+"🖤".repeat(5-v.rating)}</h4> 
                <p>${v.comment}</p>
              <h5>By  ${v.reviewerName} on ${v.date}</h5>`
                ).join("")}
          </p>
            </div>
            
            </div>
            
            
            </main>`
           document.getElementById("BackToHome").addEventListener("click",()=>{
            window.location.href="../Home/home.html"
           });
           document.getElementById("addToCart").addEventListener("click",()=>{
            cartProducts(selectedProduct)
           });
            

        }else{
            productDetails.innerHTML=`<p>Product not found....</p>`
        }
    }else{
        productDetails.innerHTML=`<p>Product not found....</p>`
    }
    
    
    
})
function cartProducts(product){
    console.log(product);
    let cart=JSON.parse(localStorage.getItem("cart"))||[];
    cart.push(product);
    localStorage.setItem("cart",JSON.stringify(cart))
    alert("product added successfully")
    
}
