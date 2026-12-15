const breedsButton = document.getElementById("breedsButton");
const photoButton = document.getElementById("photoButton");
const results = document.getElementById("results");

// Display dog breeds
breedsButton.addEventListener("click", function() {
    results.innerHTML = "Loading dog breeds...";

    fetch("https://dog.ceo/api/breeds/list/all")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Unable to load dog breeds.");
            }
            return response.json();
        })
        .then(function(data) {
            results.innerHTML = "";

            const breeds = Object.keys(data.message);
            const list = document.createElement("ul");

            for (let i = 0; i < breeds.length; i++) {
                const breed = document.createElement("li");
                breed.innerText = breeds[i];
                list.appendChild(breed);
            }

            results.appendChild(list);
        })
        .catch(function(error) {
            console.error(error);
            results.innerText = "Unable to load dog breeds. Please try again.";
        });
});

// Display a random dog photo
photoButton.addEventListener("click", function() {
    results.innerHTML = "Loading dog photo...";

    fetch("https://dog.ceo/api/breeds/image/random")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Unable to load dog photo.");
            }
            return response.json();
        })
        .then(function(data) {
            results.innerHTML = "";

            const image = document.createElement("img");
            image.src = data.message;
            image.alt = "Random dog photo";

            results.appendChild(image);
        })
        .catch(function(error) {
            console.error(error);
            results.innerText = "Unable to load dog photo. Please try again.";
        });
});