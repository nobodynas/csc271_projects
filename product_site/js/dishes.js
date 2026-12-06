// Nehemiah Speaks 12/6/2026
// This is the script for my flipcards on my homepage. I wanted to add a few dishes and didn't know a cool way to display
// them, but i came across this YT video: https://www.youtube.com/watch?v=QON4dFDzsiE
// I basically just followed that and made some adjustments. Now users can see popular dishes they might enjoy.

// constructor for the dish class
function dish(name, cuisine, avgPrice, image, cookMinutes, desc){
    this.name = name;
    this.cuisine = cuisine;
    this.avgPrice = avgPrice;
    this.image = image;
    this.cookMinutes = cookMinutes;
    this.desc = desc;

    // describe function that provides a full description on the dish
    this.describe = function(){
        return `${this.cuisine} cuisine. ${this.desc}. Normally costs around $${this.avgPrice} and takes ${this.cookMinutes} minutes to cook.`
    }
}

// creating instances of dishes
var shrimp = new dish(
    'Shrimp Tempura', 
    'Japanese', 
    17.99, 
    'images/shrimpTempura.png', 
    20, 
    'Shrimp fried in batter, normally served with sauce'
);
var chickenCordon = new dish(
    'Chicken Cordon Bleu',
    'Swiss',
    27.99,
    'images/chickenCordon.png',
    35,
    'Chicken stuffed with ham and cheese, coated with breadcrumbs'
);
var cheeseburger = new dish(
    'Cheeseburger',
    'American',
    13.99,
    'images/cheeseburger.png',
    7,
    'Beef patty with toppings of your choice on a bun'
);
var padthai = new dish(
    'Pad Thai',
    'Thai',
    16.99,
    'images/padthai.png',
    30,
    'Thin rice noodles with veggies, scrambled egg, and protein'
);
var pastelitos = new dish(
    'Pastelitos',
    'Dominican',
    4.99,
    'images/pastelitos.png',
    7,
    'Fried pastry with a meat filling'
);
var fufuEgusi = new dish(
    'Fufu and Egusi Soup',
    'West African/Nigerian',
    32.99,
    'images/fufuEgusi.png',
    60,
    'Soft, smooth dough with soup made of melon seeds, vegetables and protein'
);

// making a list of dishes to loop on
var dishes = [
    shrimp,
    chickenCordon,
    cheeseburger,
    padthai,
    pastelitos,
    fufuEgusi
];

// getting all of the front face and back face cards to loop
var cardsFront = document.getElementsByClassName('front');
var cardsBack = document.getElementsByClassName('back');

// looping through each card and updating the image and the back of the card with necessary info
for (var i = 0; i < dishes.length; i++){
    var image = cardsFront[i].querySelector('img');
    image.src = dishes[i].image;

    cardsBack[i].querySelectorAll("p")[1].textContent = dishes[i].describe();
}