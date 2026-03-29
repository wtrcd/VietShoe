const loginModal = document.getElementById("loginModal");
const userIcon = document.querySelector(".actions span:last-child");
const closeBtn = document.getElementById("closeLogin");

// Mở login
userIcon.onclick = () => {
  loginModal.style.display = "block";
};

// Đóng login
closeBtn.onclick = () => {
  loginModal.style.display = "none";
};

// Login giả lập
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if(user === "admin" && pass === "123") {
    localStorage.setItem("user", user);
    alert("Đăng nhập thành công!");
    loginModal.style.display = "none";
    showUser();
  } else {
    document.getElementById("loginError").innerText = "Sai tài khoản!";
  }
}

// Hiển thị user
function showUser() {
  const user = localStorage.getItem("user");
  if(user){
    userIcon.innerText = user;
  }
}

showUser();

const products = [
  {
    name: "Biti's Hunter",
    price: 795000,
    img: "images/biti.png"
  },
  {
    name: "Wanderlust",
    price: 749000,
    img: "images/wanderlust.png"
  },
  {
    name: "GEL-SONOMA 8",
    price: 2160000,
    img: "images/gelsoloma.png"
  },
  {
    name: "Giày Tây",
    price: 845000,
    img: "images/giaytay.png"
  }
];

const container = document.getElementById("productList");

function renderProducts(list) {
  container.innerHTML = "";
  list.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <h4>${p.name}</h4>
        <p class="price">${p.price.toLocaleString()} VND</p>
      </div>
    `;
  });
}

renderProducts(products);

// Sort
document.querySelectorAll(".sort button").forEach((btn, index) => {
  btn.addEventListener("click", () => {

    document.querySelectorAll(".sort button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    let sorted = [...products];

    if(index === 1){
      sorted.sort((a,b) => b.price - a.price);
    }
    if(index === 2){
      sorted.sort((a,b) => a.price - b.price);
    }

    renderProducts(sorted);
  });
});