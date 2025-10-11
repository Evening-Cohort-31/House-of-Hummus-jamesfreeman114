import { purchaseCombo } from "./transientState.js";

const foodOrderSubmission = (clickEvent) => {
    if (clickEvent.target.id === "purchase") {
        purchaseCombo()
    }
}

export const orderButton = () => {

    document.addEventListener("click", foodOrderSubmission)

    return `<button id="purchase">Purchase Combo</button>`


}