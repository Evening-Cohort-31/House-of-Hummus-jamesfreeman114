export const Sales = async () => {
    const sales = await fetch("http://localhost:8088/purchases?_expand=entree&_expand=side&_expand=vegetable").then(res => res.json())

    let salesDivs = sales.map(
        (purchase) => {

            const comboId = purchase.id

            const comboPrice = purchase.entree.price + 
                               purchase.side.price + 
                               purchase.vegetable.price

            const dollarPrice = comboPrice.toLocaleString("en-US", {
                                    style: "currency",
                                    currency: "USD"
                                    })

            return `<div>Receipt #${comboId} = ${dollarPrice}</div>`

        }
    )

    const allSales = salesDivs.join("")

    return allSales

}