import { setEntreeId } from "./transientState.js"

const handleEntreeChoice = (changeEvent) => {
    if (changeEvent.target.name === "entree") {
        setEntreeId(parseInt(changeEvent.target.value))
    }

}


export const Entrees = async () => {

    document.addEventListener("change", handleEntreeChoice)

    const response = await fetch("http://localhost:8088/entrees")
    
    const entreeOptions = await response.json()

    let html = ` <div class ="entree-input">
                 <h2>Base Dish</h2>

    `
    const entreeChoicesHTML = entreeOptions.map (
        (entreeOption) => {
            return `
            <div class ="entree-button">
            <input type="radio" name="entree" value=${entreeOption.id}/>${entreeOption.name}
            </div>
            `

        }
    )

    html += entreeChoicesHTML.join("")

    html +=`        
        </div>
    `
    return html
}

