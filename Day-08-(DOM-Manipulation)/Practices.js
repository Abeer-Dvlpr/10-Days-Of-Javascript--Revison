// 🔥 Practice 1
const btn = document.getElementById('btn');
const paragraph = document.getElementById('para');

btn.addEventListener("click", () => {
    paragraph.textContent = "Hello Abeer."
});

// 🔥 Practice 2
const DarkBtn = document.querySelector("#BtnDark");
DarkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// 🔥 Practice 3
const UnorderList = document.querySelector("#UnorderList");
const BtnAddlist = document.querySelector("#BtnAddlist");

BtnAddlist.addEventListener("click", () => {
    const li = document.createElement("li");
    li.textContent = "Steve";
    UnorderList.appendChild(li)
})

// 🔥 Practice 4
const BtnInput = document.querySelector("#BtnInput");
const Input = document.querySelector("#Input");
const Dtext = document.querySelector("#Dtext");

BtnInput.addEventListener("click", () => {
    Dtext.style = "padding: 1rem";
    Dtext.textContent = Input.value;
    Input.value = "";
})