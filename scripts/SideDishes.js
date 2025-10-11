import { setSideId } from "./transientState.js"

const handleSideChoice = (changeEvent) => {
    if (changeEvent.target.name === "side") {
        setSideId(parseInt(changeEvent.target.value))
    }
    
}

export const Sides = async () => {

    document.addEventListener("change", handleSideChoice)

    const response = await fetch("http://localhost:8088/sides")
    
    const sideOptions = await response.json()

    let html = ` <div class ="sides-input">
                 <h2>Sides</h2>

    `
    const sideChoicesHTML = sideOptions.map (
        (sideOption) => {
            return `
            <div class ="side-button">
            <input type="radio" name="side" value=${sideOption.id}/>${sideOption.title}
            </div>
            `

        }
    )

    html += sideChoicesHTML.join("")

    html +=`        
        </div>
    `


    return html
}

