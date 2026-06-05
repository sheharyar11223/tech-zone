const products = [
{
name:"Gaming PC",
price:"$1200",
image:"https://images.unsplash.com/photo-1587202372775-e229f172b9d7"
},
{
name:"Dell Laptop",
price:"$900",
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
},
{
name:"HP Laptop",
price:"$850",
image:"https://images.unsplash.com/photo-1517336714739-489689fd1ca8"
},
{
name:"Mechanical Keyboard",
price:"$120",
image:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae"
},
{
name:"Gaming Mouse",
price:"$70",
image:"https://images.unsplash.com/photo-1527814050087-3793815479db"
},
{
name:"Monitor 24 Inch",
price:"$250",
image:"https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc"
},
{
name:"Monitor 27 Inch",
price:"$350",
image:"https://images.unsplash.com/photo-1545239351-1141bd82e8a6"
},
{
name:"RTX Graphics Card",
price:"$800",
image:"https://images.unsplash.com/photo-1591488320449-011701bb6704"
},
{
name:"SSD 1TB",
price:"$110",
image:"https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea"
},
{
name:"SSD 2TB",
price:"$180",
image:"https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea"
},
{
name:"RAM 8GB",
price:"$40",
image:"https://images.unsplash.com/photo-1562976540-1502c2145186"
},
{
name:"RAM 16GB",
price:"$80",
image:"https://images.unsplash.com/photo-1562976540-1502c2145186"
},
{
name:"RAM 32GB",
price:"$150",
image:"https://images.unsplash.com/photo-1562976540-1502c2145186"
},
{
name:"Intel i5 Processor",
price:"$220",
image:"https://images.unsplash.com/photo-1518770660439-4636190af475"
},
{
name:"Intel i7 Processor",
price:"$350",
image:"https://images.unsplash.com/photo-1518770660439-4636190af475"
},
{
name:"Intel i9 Processor",
price:"$550",
image:"https://images.unsplash.com/photo-1518770660439-4636190af475"
},
{
name:"AMD Ryzen 5",
price:"$250",
image:"https://images.unsplash.com/photo-1518770660439-4636190af475"
},
{
name:"AMD Ryzen 7",
price:"$380",
image:"https://images.unsplash.com/photo-1518770660439-4636190af475"
},
{
name:"Gaming Headset",
price:"$90",
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
},
{
name:"Webcam HD",
price:"$60",
image:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04"
},
{
name:"USB Hub",
price:"$30",
image:"https://images.unsplash.com/photo-1580894908361-967195033215"
},
{
name:"Laptop Stand",
price:"$35",
image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085"
},
{
name:"Printer",
price:"$220",
image:"https://images.unsplash.com/photo-1563770660941-10a6360762f2"
},
{
name:"Scanner",
price:"$170",
image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
},
{
name:"WiFi Router",
price:"$95",
image:"https://images.unsplash.com/photo-1544197150-b99a580bb7a8"
},
{
name:"Motherboard",
price:"$210",
image:"https://images.unsplash.com/photo-1518770660439-4636190af475"
},
{
name:"Power Supply",
price:"$120",
image:"https://images.unsplash.com/photo-1518770660439-4636190af475"
},
{
name:"CPU Cooler",
price:"$70",
image:"https://images.unsplash.com/photo-1518770660439-4636190af475"
},
{
name:"Gaming Chair",
price:"$250",
image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
},
{
name:"Office Chair",
price:"$180",
image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
},
{
name:"Laptop Bag",
price:"$45",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"
},
{
name:"External HDD",
price:"$130",
image:"https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea"
},
{
name:"USB Flash Drive",
price:"$25",
image:"https://images.unsplash.com/photo-1580894908361-967195033215"
},
{
name:"Bluetooth Speaker",
price:"$90",
image:"https://images.unsplash.com/photo-1507878866276-a947ef722fee"
},
{
name:"Graphics Tablet",
price:"$140",
image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
},
{
name:"Microphone",
price:"$110",
image:"https://images.unsplash.com/photo-1516280440614-37939bbacd81"
},
{
name:"Projector",
price:"$500",
image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
},
{
name:"Gaming Desk",
price:"$320",
image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085"
},
{
name:"MacBook Pro",
price:"$1900",
image:"https://images.unsplash.com/photo-1517336714739-489689fd1ca8"
},
{
name:"All In One PC",
price:"$1400",
image:"https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc"
}
];

const container = document.getElementById("productContainer");

function displayProducts(items){
container.innerHTML = "";

items.forEach(product => {
container.innerHTML += `
<div class="card">
<img src="${product.image}" alt="${product.name}">
<div class="card-content">
<h3>${product.name}</h3>
<div class="price">${product.price}</div>
<button>Add To Cart</button>
</div>
</div>
`;
});
}

displayProducts(products);

document.getElementById("search").addEventListener("keyup", e=>{
const value = e.target.value.toLowerCase();

const filtered = products.filter(product =>
product.name.toLowerCase().includes(value)
);

displayProducts(filtered);
});