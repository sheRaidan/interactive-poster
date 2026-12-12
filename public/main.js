var header = document.querySelector("header");

var buttons = document.querySelectorAll(".buttons");

var colours = document.getElementById("palette");
var nameOfThing = document.getElementById("title");
var desc = document.getElementById("desc");
var result;

function getMedia(title, type){
    header.hidden = true;
    colours.innerHTML = "";

    // buttons.style.gridColumn = "span 6";

    if(type == "movie"){
        fetch(`/movie/${title}`)
        .then(response => response.json())
        .then(async data => {
            console.log(data);

            result = data.results[0];

            const url=`https://image.tmdb.org/t/p/w500/${result.poster_path}`;
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            // 1. Convert the response stream to a Blob
            const blob = await response.blob();
            // 2. Create a temporary object URL pointing to the Blob in memory
            const objectUrl = URL.createObjectURL(blob);
            // 3. Create the HTMLImageElement and wait for it to decode/load
            const img = new Image(); // Equivalent to document.createElement('img')
            img.src = objectUrl;

            // document.querySelector('#poster').appendChild(img)
            
            await img.decode(); // Ensures the image is ready before returning or drawing to canvas

            const palette = await ColorThief.getPalette(img, {colorCount: 12, colorSpace: 'rgb'});
            console.log(palette)
            palette.forEach(c => {
                console.log(c.hex())
                let swatch = document.createElement('div')
                swatch.className="swatch"
                swatch.style.backgroundColor = c.hex();
                swatch.style.color = c.textColor;
                swatch.innerHTML = `Hue: ${c.hsl().h} deg, Sat: ${c.hsl().s}%, Light: ${c.hsl().l}%`;
                colours.appendChild(swatch);
            }); 
            nameOfThing.innerHTML = result.original_title;
            desc.innerHTML = result.overview;
        })
        .catch(error => console.error(error));
    }else if(type == "tv"){
        fetch(`/tv/${title}`)
        .then(response => response.json())
        .then(async data => {
            console.log(data);

            result = data.results[0];
            
            const url=`https://image.tmdb.org/t/p/w500/${result.poster_path}`;
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            // 1. Convert the response stream to a Blob
            const blob = await response.blob();
            // 2. Create a temporary object URL pointing to the Blob in memory
            const objectUrl = URL.createObjectURL(blob);
            // 3. Create the HTMLImageElement and wait for it to decode/load
            const img = new Image(); // Equivalent to document.createElement('img')
            img.src = objectUrl;

            // document.querySelector('#poster').appendChild(img)
            
            await img.decode(); // Ensures the image is ready before returning or drawing to canvas

            const palette = await ColorThief.getPalette(img, {colorCount: 12, colorSpace: 'rgb'});
            console.log(palette)
            palette.forEach(c => {
                console.log(c.hex())
                let swatch = document.createElement('div')
                swatch.className="swatch"
                swatch.style.backgroundColor = c.hex();
                swatch.style.color = c.textColor;
                swatch.innerHTML = `Hue: ${c.hsl().h} deg, Sat: ${c.hsl().s}%, Light: ${c.hsl().l}%`;
                colours.appendChild(swatch);
            }); 
            nameOfThing.innerHTML = result.original_name;
            desc.innerHTML = result.overview;
        })
        .catch(error => console.error(error));
    }
}