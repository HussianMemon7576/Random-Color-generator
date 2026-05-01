let time;
let start = document.querySelector("#start")
let stop = document.querySelector("#stop")

function getRandomColor() {
    let hex = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        let randomIndex = Math.floor(Math.random() * 16);
        color += hex[randomIndex];
    }

    return color;
}


let chalo = function changer() {
    time = setInterval(() => {
        document.body.style.backgroundColor = getRandomColor()
    }, 1000)
}

let ruko = function sabr() {
    clearInterval(time)
    time = null
    document.body.style.backgroundColor = "black"
}
start.addEventListener("click", chalo)
stop.addEventListener("click", ruko)