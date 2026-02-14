const text1 = document.getElementById("text1");
const text2 = document.getElementById("text2");

setTimeout(() => {
    text1.classList.remove("show");
    text1.classList.add("hide");
}, 1500);

setTimeout(() => {
    text2.classList.remove("hide");
    text2.classList.add("show");
}, 3000);

setTimeout(() => {
    window.location.href = "dias1.html";
}, 4500);