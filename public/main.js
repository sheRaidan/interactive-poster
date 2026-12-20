var header = document.querySelector("header");

var buttons = document.querySelectorAll(".buttons");

var r = document.querySelector(':root');

var colours = document.getElementById("palette");
var num = document.getElementById("num");
var nameOfThing = document.getElementById("title");
var date = document.getElementById("date");
var desc = document.getElementById("desc");
var genreList = document.getElementById("genre");

var result;

var why = document.getElementById("why");
var reason = [
    {search: "coraline", why: "I like the spookyness of it. "}, 
    {search: "tangled", why: "It's just a fun movie from my childhood, back before the quirky girl archetype was overdone. "}, 
    {search: "the+lego+batman+movie", why: "It's the best representation of Batman as a character. "}, 
    {search: "the+nightmare+before+christmas", why: "I like the spookyness of it. Solid Halloween watching. "}, 
    {search: "community", why: "It's one of the funniest shows I've seen. Found family but in a world where a community college is a fever dream. "}, 
    {search: "buffy+the+vampire+slayer", why: "Solid Halloween watching. It's goofy when it wants to be but also really understands the emotions a teenage vampire slayer would have. "}, 
    {search: "new+girl", why: "The unexpected dynamics between characters are just fun to watch. "}, 
    {search: "lucifer", why: "Partly cop show, but has enough supernatural elements to be more interesting than just police stuff. "}, 
    {search: "brooklyn+nine+nine", why: "Has a lot of humour & heart to it beyond the police stuff. Also, Holt is just amazingly written. "}, 
    {search: "brain+games", why: "I'm a nerd. I love playing along with the little games. "}
];

var genres = [ // the link for the genre list on the API wasn't working so I'm adding the list myself as a proof of concept
    {"id": 28, "name": "Action"},
    {"id": 12, "name": "Adventure"},
    {"id": 10759, "name": "Action & Adventure"},
    {"id": 16, "name": "Animation"},
    {"id": 35, "name": "Comedy"},
    {"id": 80, "name": "Crime"},
    {"id": 99, "name": "Documentary"},
    {"id": 18, "name": "Drama"},
    {"id": 10751, "name": "Family"},
    {"id": 14, "name": "Fantasy"},
    {"id": 36, "name": "History"},
    {"id": 27, "name": "Horror"},
    {"id": 10762, "name": "Kids"},
    {"id": 10402, "name": "Music"},
    {"id": 9648, "name": "Mystery"},
    {"id": 10763, "name": "News"},
    {"id": 10764, "name": "Reality"},
    {"id": 10749, "name": "Romance"},
    {"id": 878, "name": "Science Fiction"},
    {"id": 10765, "name": "Sci-Fi & Fantasy"},
    {"id": 10766, "name": "Soap"},
    {"id": 10767, "name": "Talk"},
    {"id": 10770, "name": "TV Movie"},
    {"id": 53, "name": "Thriller"},
    {"id": 10752, "name": "War"},
    {"id": 10768, "name": "War & Politics"},
    {"id": 37, "name": "Western"}
];

function getMedia(title, type){
    header.hidden = true;
    colours.innerHTML = "";

    buttons.forEach(section=> {
        section.classList.add("small")
    });
    var hsl = [];

    genreList.innerHTML = "";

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
            console.log(palette);
            palette.forEach(c => {
                console.log(c.hex());
                let swatch = document.createElement('div');
                swatch.className="swatch";
                swatch.style.backgroundColor = c.hex();
                swatch.style.color = c.textColor;
                swatch.innerHTML = `Hue: ${c.hsl().h} deg, Sat: ${c.hsl().s}%, Light: ${c.hsl().l}%`;
                hsl.push([c.hsl().h, c.hsl().s, c.hsl().l]);
                colours.appendChild(swatch);
            }); 
            nameOfThing.innerHTML = result.original_title;
            date.innerHTML = result.release_date;
            desc.innerHTML = result.overview;
            num.innerHTML = result.vote_average+"/10";

            var reasoning = "";
            for (i = 0; i < reason.length; i++){
                if (reason[i].search == title){
                    reasoning = reason[i].why;
                }
            }
            why.innerHTML = `<hr><h2 onclick='showReason()'>Why I Like This</h2><p class='hide'>${reasoning}</p>`;

            r.style.setProperty("--size", `${result.vote_average*10}vw`);

            var genreText = [];

            genres.forEach(genre =>{
                if (result.genre_ids.includes(genre.id)){
                    genreText.push(genre.name);
                }
            });

            console.log(genreText);
            genreText.forEach(genre =>{
                var item = document.createElement('div');
                item.className = "genre";
                item.innerHTML = genre;
                genreList.appendChild(item);
            });

            // line up middle of genres with middle of page
            // 
            var topPad = (100 - (genreText.length * 11))/2 - 10;

            r.style.setProperty("--size2", `${topPad}vh`);

            createColours(hsl);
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
            console.log(palette);
            palette.forEach(c => {
                console.log(c.hex());
                let swatch = document.createElement('div');
                swatch.className="swatch";
                swatch.style.backgroundColor = c.hex();
                swatch.style.color = c.textColor;
                swatch.innerHTML = `Hue: ${c.hsl().h} deg, Sat: ${c.hsl().s}%, Light: ${c.hsl().l}%`;
                hsl.push([c.hsl().h, c.hsl().s, c.hsl().l]);
                colours.appendChild(swatch);
            }); 
            nameOfThing.innerHTML = result.original_name;
            date.innerHTML = result.first_air_date;
            desc.innerHTML = result.overview;
            num.innerHTML = result.vote_average+"/10";

            var reasoning = "";
            for (i = 0; i < reason.length; i++){
                if (reason[i].search == title){
                    reasoning = reason[i].why;
                }
            }
            why.innerHTML = `<hr><h2 onclick='showReason()'>Why I Like This</h2><p class='hide'>${reasoning}</p>`;

            r.style.setProperty("--size", `${result.vote_average*10}vw`);

            var genreText = [];

            genres.forEach(genre =>{
                if (result.genre_ids.includes(genre.id)){
                    genreText.push(genre.name);
                }
            });

            console.log(genreText);
            genreText.forEach(genre =>{
                var item = document.createElement('div');
                item.className = "genre";
                item.innerHTML = genre;
                genreList.appendChild(item);
            });

            // line up middle of genres with middle of page
            // 
            var topPad = (100 - (genreText.length * 11))/2 - 10;

            r.style.setProperty("--size2", `${topPad}vh`);

            createColours(hsl);
        })
        .catch(error => console.error(error));
    }

    var text = why.querySelector("p");
    text.classList.add("hide");
}

function createColours(hslList){
    console.log(hslList);

    // I changed my mind on this section but wanted to keep it as like idk a thing that I did I guess
    // average out similar colours
    // var refinedList = [];

    // for (i = 0; i < hslList.length; i++){
    //     var collectSimilar = [];
    //     var h = 0;
    //     var s = 0;
    //     var l = 0;
    //     var moddedList = hslList;
    //     for (j = i+1; j < moddedList.length; j++){
    //         // console.log(collectSimilar);
    //         if ((moddedList[i][0] > moddedList[j][0]-20 && moddedList[i][0] < moddedList[j][0]+20) && ((moddedList[i][1] > moddedList[j][1]-20 && moddedList[i][1] < moddedList[j][1]+20) && (moddedList[i][2] > moddedList[j][2]-20 && moddedList[i][2] < moddedList[j][2]+20))){
    //             collectSimilar.push([moddedList[j][0], moddedList[j][1], moddedList[j][2]]);
    //             moddedList.splice(i, 1);
    //         }
    //     }
    //     collectSimilar.push([moddedList[i][0], moddedList[i][1], moddedList[i][2]]);

    //     collectSimilar.forEach(colour =>{
    //         // console.log(colour);
    //         h += colour[0];
    //         s += colour[1];
    //         l += colour[2];
    //     });

    //     h /= collectSimilar.length;
    //     s /= collectSimilar.length;
    //     l /= collectSimilar.length;

    //     refinedList.push([h, s, l]);
    // }

    console.log(hslList);

    // console.log(refinedList);

    // find 2 darkest & find 2 lightest
    lightness = hslList.map(row => row[2]);
    lightness.sort(function(a, b){return a - b});

    console.log(lightness);

    var light1, light2, dark1, dark2;

    // how to get where in refinedList the lightness value appears ?
    // maybe an if loop ?
    for (i = 0; i < hslList.length; i++){
        if (hslList[i][2] == lightness[0]){
            r.style.setProperty("--bg1", `hsl(${hslList[i][0]}deg, ${hslList[i][1]}%, ${hslList[i][2]}%)`);
            dark1 = hslList[i];
            console.log(dark1+ ": bg1");
        }else if (hslList[i][2] == lightness[1]){
            r.style.setProperty("--bg2", `hsl(${hslList[i][0]}deg, ${hslList[i][1]}%, ${hslList[i][2]}%)`);
            dark2 = hslList[i];
            console.log(dark2+ ": bg2");
        }else if (hslList[i][2] == lightness[lightness.length -2]){
            r.style.setProperty("--text2", `hsl(${hslList[i][0]}deg, ${hslList[i][1]}%, ${hslList[i][2]}%)`);
            light2 = hslList[i];
            console.log(light2+ ": text2");
        }else if (hslList[i][2] == lightness[lightness.length -1]){
            r.style.setProperty("--text1", `hsl(${hslList[i][0]}deg, ${hslList[i][1]}%, ${hslList[i][2]}%)`);
            light1 = hslList[i];
            console.log(light1+ ": text1");
        }
    }

    // find most different
    // keeps giving values I'm alr using
    // maybe saturation would be better
    var hue= hslList.map(row => row[0]);
    var mean = hue.reduce((sum, val) => sum + val, 0) / hue.length;

    var furthest = hue.reduce((far, current) =>{
        const currentDiff = Math.abs(current - mean);
        const furthestDiff = Math.abs(far - mean);
        return currentDiff > furthestDiff ? current : far;
    });

    var accent;

    for (i = 0; i < hslList.length; i++){
        if (hslList[i][0] == furthest){
            r.style.setProperty("--accent", `hsl(${hslList[i][0]}deg, ${hslList[i][1]}%, ${hslList[i][2]}%)`);
            accent = hslList[i];
            console.log(accent+ ": accent");
        }
    }

    // check that the current accent isn't already used
    var sat = hslList.map(row => row[1]);
    sat.sort(function(a, b){return b - a});
    console.log(sat);

    var isBest = false;
    var satIndex = 0;

    while (!isBest){
        if ((accent.every((val, index) => val === light1[index]) || accent.every((val, index) => val === light2[index]))||(accent.every((val, index) => val === dark1[index]) || accent.every((val, index) => val === dark2[index]))){
            console.log("redo");
            for (i = 0; i < hslList.length; i++){
                // console.log(i);
                if (hslList[i][1] == sat[satIndex]){
                    r.style.setProperty("--accent", `hsl(${hslList[i][0]}deg, ${hslList[i][1]}%, ${hslList[i][2]}%)`);
                    accent = hslList[i];
                    console.log(accent+ ": accent");
                }
            }
        }else{
            isBest = true;
        }
        satIndex++;
    }
}

// function genre(type){
//     fetch(`/genre/${type}/list`)
//     .then(response => response.json())
//     .then(async data => {
//         console.log(data);
//     })
//     .catch(error => console.error(error));
// }

function showReason(){
    var text = why.querySelector("p");
    text.classList.remove("hide");
}