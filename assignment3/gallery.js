
// connection to the gallery container
const gallery = document.getElementById("card-galleries");


// automatic filenames for numbered cards
function numberedCards(prefix, count) {
    return Array.from({ length: count }, (_, i) =>
        `${prefix}-${String(i + 1).padStart(2, "0")} copy.png`
    );
}


// front and back of each business card
function businessCards(names) {
    return names.flatMap(name => [
        `${name}_back copy.png`,
        `${name}_front copy.png`
    ]);
}


// different card categories
const categories = [

    // character card collection
    {
        title: "Character Cards",
        description: "Choose a character and take on a new identity in Palm City.",
        files: [
            "gloria-gold copy.png",
            "blair-vanderbilt copy.png",
            "josephine-dixon copy.png",
            "stephanie-shirley copy.png",
            "leah-gordon copy.png",
            "jason-koon copy.png",
            "richard-wershe-jr copy.png",
            "lil-chuck copy.png",
            "david-solomon copy.png",
            "yegor-khomyakov copy.png"
        ]
    },

    // pet card collection
    {
        title: "Pet Cards",
        description: "Each pet comes with its own personality and special ability.",
        files: [
            "bubbles copy.png",
            "el-chapo copy.png",
            "pablo copy.png",
            "turbo copy.png",
            "tyson copy.png",
            "slim-shady copy.png",
            "don-diablo copy.png",
            "diesel copy.png",
            "gatto copy.png",
            "nacho-libre copy.png"
        ]
    },

    // businesses from all six districts
    {
        title: "Business Cards",
        description: "Purchase and upgrade businesses across the six districts of Palm City.",
        files: businessCards([
            "liquor_store",
            "tattoo_shop",
            "drive_in_movie_theater",
            "fish_market",
            "dive_bar",
            "smuggling_pier",
            "cannabis_warehouse",
            "street_racing_garage",
            "underground_fight_club",
            "casino",
            "strip_club",
            "nightclub",
            "stock_exchange",
            "sushi_bar",
            "luxury_hotel",
            "luxury_resort",
            "plastic_surgery",
            "yacht_club"
        ])
    },

    // life event cards and card back
    {
        title: "Life Event Cards",
        description: "Unexpected events that can change a player's situation at any moment.",
        files: [
            "life-events-back copy.png",
            ...numberedCards("life-events", 20)
        ]
    },

    // chaos cards and card back
    {
        title: "Chaos Cards",
        description: "Citywide events that affect players and businesses throughout Palm City.",
        files: [
            "chaos-back copy.png",
            ...numberedCards("chaos", 19)
        ]
    },

    // dirty move cards and card back
    {
        title: "Dirty Move Cards",
        description: "Strategic moves that allow players to interfere with their competition.",
        files: [
            "dirty-moves-back copy.png",
            ...numberedCards("dirty-moves", 18)
        ]
    },

    // heist cards and card back
    {
        title: "Heist Cards",
        description: "High-risk opportunities with potentially high rewards.",
        files: [
            "heists-back copy.png",
            ...numberedCards("heists", 16)
        ]
    },

    // black market cards and card back
    {
        title: "Black Market Cards",
        description: "Special items that give players additional advantages during gameplay.",
        files: [
            "black-market-back copy.png",
            ...numberedCards("black-market", 11)
        ]
    },

    // six different currency designs
    {
        title: "Game Currency",
        description: "Custom-designed currency inspired by the six districts of Palm City.",
        type: "money",
        files: [
            "money-50 copy.png",
            "money-100 copy.png",
            "money-200 copy.png",
            "money-500 copy.png",
            "money-1000 copy.png",
            "money-5000 copy.png"
        ]
    }

];


// automatic creation of each gallery
categories.forEach(category => {

    // separate container for each category
    const group = document.createElement("div");
    group.className = "gallery-group";


    // category heading
    const heading = document.createElement("h4");
    heading.textContent = category.title;


    // short category description
    const description = document.createElement("p");
    description.textContent = category.description;


    // container around the card grid
    const wrapper = document.createElement("div");
    wrapper.className = "gallery-wrapper";


    // grid for the individual cards
    const row = document.createElement("div");
    row.className = "card-row";


    // separate styling for the currency
    if (category.type === "money") {
        row.classList.add("money-row");
    }


        // show all business cards and limit other categories
    const visibleCards = category.title === "Business Cards"
        ? category.files
        : category.files.slice(0, 10);

    visibleCards.forEach(file => {

        // container for each individual card
        const card = document.createElement("div");
        card.className = "gallery-card";


        // automatic loading of each image
        const img = document.createElement("img");
        img.src = encodeURI(file);


        // image description based on filename
        img.alt = file.replace(" copy.png", "");


        // image loading when needed
        img.loading = "lazy";


        // removal of missing images
        img.onerror = () => {
            card.remove();
            console.warn("Missing image:", file);
        };


        // adding the image to its container
        card.appendChild(img);


        // adding the card to the grid
        row.appendChild(card);

    });


    // adding the grid to the wrapper
    wrapper.appendChild(row);


    // combining the heading and description with the gallery
    group.append(heading, description, wrapper);


    // adding the finished category to my website
    gallery.appendChild(group);

});
