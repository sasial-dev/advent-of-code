const doc = await Bun.file("2023/04/input.txt").text();

const getCard = /Card +(\d+): /
const number = /(\d+)/g

const cardValues = doc.split("\n");

const totalCards = cardValues.reduce((total, card) => {
    const [cardString, _cardNum] = getCard.exec(card)!
    const cardNum = Number(_cardNum)
    const cardMutiplier = total.get(cardNum)!;

    let wonCards = 0;

    const [winningCards, entries] = card.substring(cardString.length).split(" | ").map((val) => val.match(number)!)

    for (const entry of entries) {
        if (winningCards.includes(entry)) {
            wonCards++;
        }
    }

    for (let i = 1; i < wonCards + 1; i++) {
        if (!total.has(cardNum + i)) break;
        total.set(cardNum + i, total.get(cardNum + i)! + cardMutiplier)
    }

    return total;
}, new Map<number, number>(cardValues.map((_, i) => [i + 1, 1])))


console.log(Array.from(totalCards.values()).reduce((total, current) => total + current, 0))
