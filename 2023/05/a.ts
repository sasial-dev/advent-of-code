const doc = await Bun.file("2023/05/input.txt").text();

const isMatch = /map :/
const number = /(\d+)/g

let lines = doc.split("\n").filter((val) => !!val);

const seeds = lines.shift()!.substring(7).match(number)!.map(Number)

console.log(lines)
