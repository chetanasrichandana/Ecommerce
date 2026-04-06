let product = []
function fetchData(){
    fetch("https://dummyjson.com/products").then((res) =>{
        return res.json();
    }).then((val)=>{
        console.log(val.products);
        product = val.products
        localStorage.setItem("allproducts", JSON.stringify(product));
        displayProduct(product)
    })
}
fetchData()
function displayProduct(prod){
    let output = "";
    prod.map((val)=>{
        output+=`
        <main>
        <img src = "${val.thumbnail}"/>
        <h3>${val.title}</h3>

        <div id="one">
        <button>⭐${val.rating}</button>
        <h4>₹${Math.floor(val.price*90)}</h4>
        </div>

        <div id="detailBox">
        <h4>InStock: ${val.stock}</h4>
        <button onclick="viewDetails(${val.id})">Details</button>
        </div>

        </main>
        `
    });
    document.getElementById("productContainer").innerHTML = output;
}

document.getElementById("searchProduct").addEventListener("input", function data(e){
    let searchTerm = e.target.value.toLowerCase();
    let filteredProduct = product.filter((v)=>{
        return v.title.toLowerCase().includes(searchTerm) || v.category.toLowerCase().includes(searchTerm)
    });
    displayProduct(filteredProduct)
})

function viewDetails(id){
    console.log(id);
    localStorage.setItem("productId", id);
    window.location.href = "../Details/details.html"
}
