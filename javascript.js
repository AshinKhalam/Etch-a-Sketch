//STATIC DIVS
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


//INSIDE MAIN DIV

const resizeButton = document.createElement("button")
resizeButton.textContent = "Resize grid"
main.appendChild(resizeButton)

const container = document.createElement("div");
container.classList.add("container");
container.style.border = "2px solid"

main.appendChild(container)

//FUNCTION TO FILL THE CONTAINER

function fillContainer(size){
    container.innerHTML = "";
    let containerSize =  (container.clientWidth)/size;

    for (let i = 0; i < size * size; i++){
        let square = document.createElement("div");
        square.classList.add("square");
        square.style.opacity = "0.1";        
        square.style.width = `${containerSize}px`
        square.style.height = `${containerSize}px`
        container.appendChild(square);
        square.addEventListener('mouseenter', (event) => {
            square.style.backgroundColor = 'blue';
            
            
            square.style.opacity = `${Number(square.style.opacity) + 0.1}`
        })

    }
    
    
}

fillContainer(16)

//PROMPT TO CHANGE SIZE OF GRID

resizeButton.addEventListener('click', (event) => {
    let size = prompt("Input desired size (no. of squares per side)")
    size = Number(size)
    
    if (isNaN(size) || size < 1 || size > 100){
        alert("Please enter a valid number between 1 and 100")
    }
    else{
        fillContainer(size)
    }
    
})

//COLOR CHANGE ON HOVER

