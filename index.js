const ctime1 = document.querySelector(".ctime1");
const ctime2 = document.querySelector(".ctime2");
const ctime3 = document.querySelector(".ctime3");
const btnA = document.querySelector("#btnA");
const btnB = document.querySelector("#btnB");
const btnC = document.querySelector("#btnC");
const con = document.querySelector(".con");
let id;
let s = 0;
let m = 0;
let h = 0;
let arr = [];
function run() {
  s++;
  ctime3.innerText = `${s.toString().padStart(2, "00")}`;
  if (s === 60) {
    s = 0;
    m++;
    ctime2.innerText = `${m.toString().padStart(2, "00")}:`;
  }
  if (m === 60) {
    m = 0;
    h++;
    ctime1.innerText = `${h.toString().padStart(2, "00")}:`;
  }
}
console.log(id);

btnB.addEventListener("click", () => {
  console.log(id);

  id = setInterval(run, 1000);
});
btnA.addEventListener("click", () => {
  arr.push({ se: s, mi: m, ho: h });
  onload();
  clearInterval(id);
});
btnC.addEventListener("click", () => {
  s = 0;
  h = 0;
  m = 0;
  arr = [];
  onload();
  clearInterval(id);
  ctime3.innerText = `${s.toString().padStart(2, "00")}`;
  ctime2.innerText = `${m.toString().padStart(2, "00")}:`;
  ctime1.innerText = `${h.toString().padStart(2, "00")}:`;
});
function onload() {
  let html = ``;
  arr.forEach((ele, index) => {
    html += `
       <div class="conA">
      <h2 class="heading">${ele.ho.toString().padStart(2, "00")}:${ele.mi
      .toString()
      .padStart(2, "00")}:${ele.se.toString().padStart(2, "00")}</h2>
      <button class="btnD" onclick="deleteA(${index})">delete</button>
    </div>
    `;
  });
  con.innerHTML = html;
}
function deleteA(i) {
  arr.splice(i, 1);
  onload();
}
