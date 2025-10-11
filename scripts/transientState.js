const transientState = {
    entreeId: 0,
    sideId: 0,
    vegetableId: 0
}

export const setEntreeId = (entreeChoice) => {
    transientState.entreeId = entreeChoice

}

export const setSideId = (sideChoice) => {
    transientState.sideId = sideChoice
}    


export const setVeggieId = (veggieChoice) => {
    transientState.vegetableId = veggieChoice

}

export const purchaseCombo = async () => {
    const postOptions = {
        method: "POST",
        headers: {
        "Content-Type": "application/json"    
        },
        body: JSON.stringify(transientState)
    }

    const response = await fetch("http://localhost:8088/purchases", postOptions)

    const customEvent = new CustomEvent("orderPlaced")
    document.dispatchEvent(customEvent)


}