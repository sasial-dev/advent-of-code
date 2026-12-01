const doc = await Bun.file("2023/04/input.txt").text();

const getCard = /Card +(\d+): /
const number = /(\d+)/g

const cards = doc.split("\n").reduce((total, currentValue) => {
    let wonCards = 0;

    const cardNum = getCard.exec(currentValue)!
    
    const [winningCards, entries] = currentValue.substring(cardNum[0].length).split(" | ").map((val) => val.match(number)!)

    for (const entry of entries) {
        if (winningCards.includes(entry)) {
            if (wonCards === 0) {
                wonCards = 1
            } else {
                wonCards *= 2;
            }
        }
    }

    return total + wonCards;
}, 0)

console.log(cards)
