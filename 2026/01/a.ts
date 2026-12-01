const file = await Bun.file("2026/01/input.txt").text()

const numbers = file.split("\n")
const occurences: Record<string, number> = {};

for (const number of numbers) {
    occurences[number] = (occurences[number] ?? 0) + 1; 
}

const largest = Object.entries(occurences).toSorted(([, a], [, b]) => b - a);

console.log(Number(largest[0]![0]) * Number(largest[1]![0]) * Number(largest[2]![0]))
