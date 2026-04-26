let btn = document.querySelector("#btn")
btn.addEventListener("click", () => {
        container.textContent = ""
        let num = parseInt(prompt("teste"))
        while (num > 100){
            window.alert("Error. Enter a number greater than 100")
            num = parseInt(prompt("teste"))
        }
        genEas(num)
} )

let container = document.querySelector("#container")
function genEas(num){
    
        for (let i = 0; i < num * num; i++){
        let div = document.createElement("div")
        div.style.aspectRatio = "1 / 1"
        div.style.background = "pink"
        div.style.flex = `0 0 calc(100% /${num})`
        div.addEventListener("mouseenter", () => div.style.backgroundColor = "cyan")
        container.appendChild(div)
    }


}

