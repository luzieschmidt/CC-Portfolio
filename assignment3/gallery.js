
const gallery = document.getElementById("card-galleries");

// Generate numbered card filenames
function numberedCards(prefix, count) {
    return Array.from({ length: count }, (_, i) =>
        `${prefix}-${String(i + 1).padStart(2, "0")} copy.png`
    );
}

// Generate front and back business cards
function businessCards(names) {
    return names.flatMap(name => [
        `${name}_back copy.png`,
        `${name}_front copy.png`
    ]);
}

const categories = [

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

    {
        title: "Life Event Cards",
        description: "Unexpected events that can change a player's situation at any moment.",
        files: [
            "life-events-back copy.png",
            ...numberedCards("life-events", 20)
        ]
    },

    {
        title: "Chaos Cards",
        description: "Citywide events that affect players and businesses throughout Palm City.",
        files: [
            "chaos-back copy.png",
            ...numberedCards("chaos", 19)
        ]
    },

    {
        title: "Dirty Move Cards",
        description: "Strategic moves that allow players to interfere with their competition.",
        files: [
            "dirty-moves-back copy.png",
            ...numberedCards("dirty-moves", 18)
        ]
    },

    {
        title: "Heist Cards",
        description: "High-risk opportunities with potentially high rewards.",
        files: [
            "heists-back copy.png",
            ...numberedCards("heists", 16)
        ]
    },

    {
        title: "Black Market Cards",
        description: "Special items that give players additional advantages during gameplay.",
        files: [
            "black-market-back copy.png",
            ...numberedCards("black-market", 11)
        ]
    },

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

// Build each gallery
categories.forEach(category => {

    const group = document.createElement("div");
    group.className = "gallery-group";

    const heading = document.createElement("h4");
    heading.textContent = category.title;

    const description = document.createElement("p");
    description.textContent = category.description;

    const wrapper = document.createElement("div");
    wrapper.className = "gallery-wrapper";

    const row = document.createElement("div");
    row.className = "card-row";

    if (category.type === "money") {
        row.classList.add("money-row");
    }

    category.files.forEach(file => {

        const button = document.createElement("button");
        button.className = "gallery-card";

        const img = document.createElement("img");
        img.src = encodeURI(file);
        img.alt = file.replace(" copy.png", "");
        img.loading = "lazy";

        img.onerror = () => {
            button.remove();
            console.warn("Missing image:", file);
        };

        button.appendChild(img);
        row.appendChild(button);

        button.addEventListener("click", () => {
            document.getElementById("preview-image").src = img.src;
            document.getElementById("preview-image").alt = img.alt;
            document.getElementById("card-preview").showModal();
        });

    });

    const previous = document.createElement("button");
    previous.className = "gallery-arrow previous";
    previous.textContent = "‹";
    previous.setAttribute("aria-label", "Scroll left");

    const next = document.createElement("button");
    next.className = "gallery-arrow next";
    next.textContent = "›";
    next.setAttribute("aria-label", "Scroll right");

    previous.onclick = () => {
        row.scrollBy({ left: -500, behavior: "smooth" });
    };

    next.onclick = () => {
        row.scrollBy({ left: 500, behavior: "smooth" });
    };

    wrapper.append(previous, row, next);
    group.append(heading, description, wrapper);
    gallery.appendChild(group);

});

// Close enlarged card
const preview = document.getElementById("card-preview");

document.getElementById("close-preview").onclick = () => {
    preview.close();
};

preview.addEventListener("click", event => {
    if (event.target === preview) {
        preview.close();
    }
});
