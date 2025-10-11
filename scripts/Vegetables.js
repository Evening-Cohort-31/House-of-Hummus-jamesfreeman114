import { setVeggieId } from "./transientState.js"

const handleVeggieChoice = (changeEvent) => {
    if (changeEvent.target.name === "veggie") {
        setVeggieId(parseInt(changeEvent.target.value))
    }
}

export const Veggies = async () => {

    document.addEventListener("change", handleVeggieChoice)

    const response = await fetch("http://localhost:8088/vegetables")
    
    const veggieOptions = await response.json()

    let html = ` <div class ="veggie-input">
                 <h2>Vegetable</h2>

    `
    const veggieChoicesHTML = veggieOptions.map (
        (veggieOption) => {
            return `
            <div class ="veggie-button">
            <input type="radio" name="veggie" value=${veggieOption.id}/>${veggieOption.type}
            </div>
            `

        }
    )

    html += veggieChoicesHTML.join("")

    html +=`        
        </div>
    `


    return html
}
