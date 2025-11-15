// const getData = async () => {
//     const phil = await fetch('https://restcountries.com/v3.1/name/philippines')
//     const japan = await fetch('https://restcountries.com/v3.1/name/japan')
//     const thai = await fetch('https://restcountries.com/v3.1/name/thailand')
//     const korea = await fetch('https://restcountries.com/v3.1/name/korea')
//     const philRes = await phil.json()
//     const japanRes = await japan.json()
//     const thaiRes = await thai.json()
//     const koreaRes = await korea.json()
//     return [philRes, japanRes, thaiRes, koreaRes]
// }


// getData().then((data) => {
//     console.log(data)
// })


const main = document.querySelector("#main");
const cartItems = document.querySelector("#cart-items");

// const h1Title = main.firstElementChild;

// const sectionTop = h1Title.nextElementSibling;






const product = main.firstElementChild.nextElementSibling

const secp = product.firstElementChild.nextElementSibling

const h1card = secp.firstElementChild

const pcard = h1card.nextElementSibling

const h2card = pcard.nextElementSibling

const btncard = h2card.nextElementSibling


const products = Array.from(product.children);




const btns = Array.from(products);

console.log(btns);

btns.forEach((p) => {
    p.addEventListener("click", () => {
        console.log("Added to Cart");
        const div = document.createElement('div');
        div.style.backgroundColor = "#ffffff";
        const h2 = document.createElement('h2');
        h2.textContent = h2card.textContent;
        const p = document.createElement('p');
        p.textContent = pcard.textContent;
        div.appendChild(h2);
        div.appendChild(p);
        cartItems.appendChild(div);
    });
})












