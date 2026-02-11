const addToCartButtons=document.querySelectorAll(".add-to-cart");
const cartItems=document.getElementById("cartItems");
const totalPrice=document.getElementById("totalPrice");
const cartCount=document.getElementById("cartCount");

let cart=JSON.parse(localStorage.getItem("cart")) || [];

function saveCart(){
    localStorage.setItem("cart",JSON.stringify(cart));
}

function addToCart(name, price){
    const existingProduct= cart.find(item=>item.name===name);
    if(existingProduct){
        existingProduct.quantity++;
    }else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart();
}

function updateCart(){
    cartItems.innerHTML="";
    
    let total=0;
    let count=0;

    cart.forEach((item, index)=> {
        total += item.price*item.quantity;
        count += item.quantity;
        
        
        const li=document.createElement("li");
        li.className="cart-item";
        li.innerHTML= `
        <span>${item.name}x${item.quantity}</span>
        <span>${item.price *item.quantity} €</span>
        <button data-index="${index}">❌</button>
        `;

        cartItems.appendChild(li);
    });

    totalPrice.textContent=total;
    cartCount.textContent=count;

    saveCart();
}


addToCartButtons.forEach(button=>{
    button.addEventListener("click",function (){
        const card = this.parentElement;
        const name = card.querySelector("h3").textContent;
        const price = parseInt(card.querySelector(".price").textContent);

        addToCart(name, price);
        updateCart();
    })
})

cartItems.addEventListener("click",function(e){
    if(e.target.tagName==="BUTTON"){
        const index=e.target.getAttribute("data-index");
        cart.splice(index, 1);
        updateCart();
    }
})


updateCart();