let container = document.querySelector("#container")
for (let i = 0; i < 256; i++){
    let div = document.createElement("div")
    div.style.margin = "1px"
    div.style.height = "25px"
    div.style.width = "25px"
    div.style.backgroundColor = "pink"
    div.addEventListener("mousemove", () => div.style.backgroundColor = "cyan")
    container.appendChild(div)
}

