const animals = [
	{ id: 1, name: "Luna", species: "cat", age: 3, adopted: false },
	{ id: 2, name: "Biscuit", species: "dog", age: 7, adopted: true },
	{ id: 3, name: "Pepper", species: "cat", age: 1, adopted: true },
	{ id: 4, name: "Moose", species: "dog", age: 5, adopted: false },
	{ id: 5, name: "Charly", species: "dog", age: 4, adopted: false },
	{ id: 6, name: "Bill", species: "cat", age: 0.5, adopted: true },
	{ id: 7, name: "Chompers", species: "rabbit", age: 0.5, adopted: false },
	{ id: 8, name: "Beowulf", species: "dog", age: 7, adopted: true },
];

// Instructions for every task are in README.md.
// Write your code below each heading,
// Be sure to add your own comments to the code you are writing

// ---------------------------------------------------------------------------
// Task 1 — Animal names with .map()
// ---------------------------------------------------------------------------

let mappedAnimals = []
for (animal in animals) {
	mappedAnimals = animals.map(function (animal) {
		mappedAnimals.push(animal.name);
		return animal.name;
	});
};
console.log(mappedAnimals);

// ---------------------------------------------------------------------------
// Task 2 — Log each animal with .forEach()
// ---------------------------------------------------------------------------

animals.forEach(function (animal, index) {
	console.log(animal);
});

// ---------------------------------------------------------------------------
// Task 3 — Log each animal again with for...of
// ---------------------------------------------------------------------------

for (animal in animals) {
	console.log(animals[animal].name);
};

// ---------------------------------------------------------------------------
// Task 4 — Adopted and available animals with .filter()
// ---------------------------------------------------------------------------

let adopted = animals.filter(function (animal) {
	return animal.adopted
});
let available = animals.filter(function (animal) {
	return !animal.adopted
});

console.log(adopted);
console.log(available);


// ---------------------------------------------------------------------------
// Task 5 — Available dogs with method chaining
// ---------------------------------------------------------------------------

let availableDogs = available.filter(function (animal) {
	return animal.species == "dog";
});

console.log(availableDogs);

// ---------------------------------------------------------------------------
// Task 6 — Average age with .reduce()
// ---------------------------------------------------------------------------

let totalAges = animals.reduce(function (total, animal) {
	return total + animal.age;
}, 0);

let avgAge = totalAges / animals.length;

console.log(avgAge);
// ---------------------------------------------------------------------------
// Task 7 — Write isCat, isAdopted, and getName
// ---------------------------------------------------------------------------

function isCat(animal) {
	return animal.species === "cat";
};

function isAdopted(animal) {
	return animal.adopted;
};

function getName(animal) {
	return animal.name;
};

// ---------------------------------------------------------------------------
// Task 8 — Adopted cats, using your own functions as callbacks
// ---------------------------------------------------------------------------

let adoptedCats = [];

animals.forEach(function (animal, index){
	if (isCat(animal)){
		if (isAdopted(animal)){
			adoptedCats.push(getName(animal));
		}
	}
});

adoptedCats.forEach(function(cat){
	console.log(cat);
});

// ---------------------------------------------------------------------------
// Task 9 — Write makeSpeciesChecker (a closure)
// ---------------------------------------------------------------------------

function makeSpeciesChecker(species){
	return function(animal){
		if (animal.species === species){
			return true;
		}
	}
}

let isDog = makeSpeciesChecker("dog");
let isRabbit = makeSpeciesChecker("rabbit");

animals.forEach(function (animal, index){
	if (isDog(animal) || isRabbit(animal)){
		console.log(animal.name);
	}
});

// ---------------------------------------------------------------------------
// Task 10 — Build isDog and isRabbit, then log their names
// ---------------------------------------------------------------------------
