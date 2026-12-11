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

// ---------------------------------------------------------------------------
/* I mapped the animals in animals to an empty
array called mappedanimals and printed the array once I filled it*/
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
/*reading animals from the animals array using foreach.
foreach iterates through an array.*/
// ---------------------------------------------------------------------------

animals.forEach(function (animal, index) {
	console.log(animal);
});

// ---------------------------------------------------------------------------
/* logging each animal name with for, its an iterative loop like
foreach it just looks a little different */
// ---------------------------------------------------------------------------

for (animal in animals) {
	console.log(animals[animal].name);
};

// ---------------------------------------------------------------------------
/*adopted variable is a function that returns all adopted animals
of the animal array by only leaving entries where adopted is true.
I just copied the same function and added the not (!) symbol to get
the available ones*/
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
/* Filtering like in the last bit of code, just returning the dogs from the
available array instead to get.. availabledogs*/
// ---------------------------------------------------------------------------

let availableDogs = available.filter(function (animal) {
	return animal.species == "dog";
});

console.log(availableDogs);

// ---------------------------------------------------------------------------
/* total ages adds up the ages of the animals starting at zero,
then i divided by the animal array length or total animal number
for an avg*/
// ---------------------------------------------------------------------------

let totalAges = animals.reduce(function (total, animal) {
	return total + animal.age;
}, 0);

let avgAge = totalAges / animals.length;

console.log(avgAge);
// ---------------------------------------------------------------------------
/* pretty simple comparison functions for later chaining*/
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
/* empty array adoptedcats to be filled and printed.
use the functions from before to do a chained comparison check or nested.
going through the animals array and comparing each animal to the function criteria*/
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
/* A function that returns a function. The function it returns does  a comparison.
by creating a makespecieschecker function, you put in the species and 
the returned function does the comparing so its easier to use.*/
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
/* I did this above this comment, but I use the function maker explained before
to check for animal species, the rest is just a basic loop and check through the animals array
again*/
// ---------------------------------------------------------------------------
