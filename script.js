
let son1 = prompt("1-raqamni kiriting")

let operator = prompt("Tanlang \n 1)+\n2)-\n3)*\n4)/")

let son2 = prompt("2-raqamni kiriting")

let katak1 = document.getElementById("katak1")
let katak2 = document.getElementById("katak2")
let katak3 = document.getElementById("katak3")

let but = document.getElementById("but")
let div1 = document.getElementById("div1")

if (operator === "1") {
    katak1.textContent = son1
    katak2.textContent = "+"
    katak3.textContent = son2
}
else if (operator === "2") {
    katak1.textContent = son1
    katak2.textContent = "-"
    katak3.textContent = son2
}
else if (operator === "3") {
    katak1.textContent = son1
    katak2.textContent = "*"
    katak3.textContent = son2
}
else if (operator === "4") {
    katak1.textContent = son1
    katak2.textContent = "/"
    katak3.textContent = son2
}
else {
    alert("Siz xato operatorni tanladingiz")
}

function tekshir() {

    if (operator === "1") {
        div1.textContent = "Natija: " + (Number(son1) + Number(son2))
    }
    else if (operator === "2") {
        div1.textContent = "Natija: " + (Number(son1) - Number(son2))
    }
    else if (operator === "3") {
        div1.textContent = "Natija: " + (Number(son1) * Number(son2))
    }
    else if (operator === "4") {
        div1.textContent = "Natija: " + (Number(son1) / Number(son2))
    }
}
