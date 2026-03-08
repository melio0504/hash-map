import HashMap from './HashMap.js';

const map = HashMap();

// Populate Hash Map
map.set('apple', 'red')
map.set('banana', 'yellow')
map.set('carrot', 'orange')
map.set('dog', 'brown')
map.set('elephant', 'gray')
map.set('frog', 'green')
map.set('grape', 'purple')
map.set('hat', 'black')
map.set('ice cream', 'white')
map.set('jacket', 'blue')
map.set('kite', 'pink')
map.set('lion', 'golden')

console.log("Length:", map.length())

map.set("apple", "green")
console.log("Updated apple:", map.get("apple"))

map.set("moon", "silver")

console.log("Keys:", map.keys())
console.log("Values:", map.values())
console.log("Entries:", map.entries())

console.log("Has dog:", map.has("dog"))
console.log("Remove dog:", map.remove("dog"))
console.log("Has dog:", map.has("dog"))

map.clear()
console.log("Length after clear:", map.length())
console.log("Entries after clear:", map.entries())
