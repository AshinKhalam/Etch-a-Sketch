// static divs
const header = document.createElement("div")
header.style.border = "2px solid"

const headerText = document.createElement("h1");
headerText.textContent = "Etch-a-Sketch";
header.appendChild(headerText)
header.classList.add("header")

const main = document.createElement("div")
main.style.border = "2px solid"
main.classList.add("main");

const footer = document.createElement("div")
footer.textContent = "Footer"
footer.style.border = "2px solid"
footer.classList.add("footer");

document.body.appendChild(header);
document.body.appendChild(main);
document.body.appendChild(footer);


//inside main div

const resizeButton = document.createElement("button")
resizeButton.textContent = "Resize grid"
main.appendChild(resizeButton)

const container = document.createElement("div");
container.classList.add("container");
container.style.border = "2px solid"

main.appendChild(container)

// filling container

function fillContainer(size){
    container.innerHTML = "";
    let containerSize =  container.clientWidth/size 
    for (let i = 0; i < size * size; i++){
        let square = document.createElement("div");
        square.classList.add("square");        
        square.style.width = `${containerSize}px`
        square.style.height = `${containerSize}px`
        container.appendChild(square);

    }
}



fillContainer(10)