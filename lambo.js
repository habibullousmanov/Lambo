 const loginBox = document.getElementById('loginBox');
  const main = document.getElementById('main');

    const adsData = [
    {
      name: 'Lamborghini Huracan Evo 2020',
      price: 245000,
      phone: '+998 90 690 20 11',
      img: './assets/img/image copy.png'
    },
    {
      name: 'BMW M5 2019',
      price: 65000,
      phone: '+998 93 408 38 89',
      img: './assets/img/image copy 2.png'
    },
    {
      name: 'Toyota Supra 2021',
      price: 55000,
      phone: '+998 90 279 48 84',
      img: './assets/img/image copy 3.png'
    },
    {
        name:'Ferrari 2022',
        price:70000,
        phone:'+998 91 757 48 84',
        img: './assets/img/image copy 4.png'
    },
    {
        name:'Buggatti 2023',
        price:100000,
        phone:'+998 90 275 48 84',
        img: './assets/img/image copy 5.png'
    },
    {
        name:'Mersedess Bens 2025',
        price:70000,
        phone:'+998 90 278 48 84',
        img: './assets/img/image copy 6.png'
    }
  ];

const adsEl = document.getElementById('ads');
const searchEl = document.getElementById('search');
const minEl = document.getElementById('minPrice');
const maxEl = document.getElementById('maxPrice');


function login() {
const u = loginUser.value.trim();
const p = loginPass.value.trim();


if (u && p) {
loginBox.style.display = 'none';
main.classList.remove('hidden');
} else {
alert('Login va parolni kiriting');
}
}


const orderList = document.getElementById('orderList');


let orders = [];
function renderAds(list) {
adsEl.innerHTML = '';
list.forEach(car => {
adsEl.innerHTML += `
<div class="ad">
<img src="${car.img}" alt="${car.name}">
<div class="ad-body">
<h3>${car.name}</h3>
<div class="price">$${car.price}</div>
<div>📞 ${car.phone}</div>
<button onclick="orderCar('${car.name}', ${car.price}, '${car.phone}')">Sotib olish</button>
</div>
</div>`;
});
}




function filterAds() {
const s = searchEl.value.toLowerCase();
const min = Number(minEl.value) || 0;
const max = Number(maxEl.value) || Infinity;

const filtered = adsData.filter(car =>
car.name.toLowerCase().includes(s) &&
car.price >= min && car.price <= max
);


renderAds(filtered);
}


searchEl.addEventListener('input', filterAds);
minEl.addEventListener('input', filterAds);
maxEl.addEventListener('input', filterAds);


renderAds(adsData);


function orderCar(name, price, phone) {
orders.push({ name, price, phone });
renderOrders();alert('Buyurtma qabul qilindi!');
}


function renderOrders() {
orderList.innerHTML = '';
orders.forEach((o, i) => {
orderList.innerHTML += `<p>${i + 1}. ${o.name} — $${o.price} | 📞 ${o.phone}</p>`;
});
}