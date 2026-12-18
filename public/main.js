var header = document.querySelector("header");

var buttons = document.querySelectorAll(".buttons");

var r = document.querySelector(':root');

var colours = document.getElementById("palette");
var num = document.getElementById("num");
var nameOfThing = document.getElementById("title");
var date = document.getElementById("date");
var desc = document.getElementById("desc");

var result;

var why = document.getElementById("why");
var reason = [
    {search: "coraline", why: "I like the spookyness of it. "}, 
    {search: "tangled", why: ""}, 
    {search: "the+lego+batman+movie", why: "It's the best representation of Batman as a character. "}, 
    {search: "the+nightmare+before+christmas", why: "I like the spookyness of it. "}, 
    {search: "community", why: "It's one of the funniest shows I've seen. "}, 
    {search: "buffy+the+vampire+slayer", why: ""}, 
    {search: "new+girl", why: ""}, 
    {search: "lucifer", why: ""}, 
    {search: "brooklyn+nine+nine", why: ""}, 
    {search: "brain+games", why: "I'm a nerd. "}
];

function getMedia(title, type){
    header.hidden = true;
    colours.innerHTML = "";

    buttons.forEach(section=> {
        section.classList.add("small")
    });
    var hsl = [];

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
            createColours(hsl);
        })
        .catch(error => console.error(error));
    }

    var text = why.querySelector("p");
    text.classList.add("hide");
}

function createColours(hslList){
    console.log(hslList);

    // average out similar colours
    var refinedList = [];

    for (i = 0; i < hslList.length; i++){
        var collectSimilar = [];
        var h = 0;
        var s = 0;
        var l = 0;
        var moddedList = hslList;
        for (j = i+1; j < moddedList.length; j++){
            // console.log(collectSimilar);
            if ((moddedList[i][0] > moddedList[j][0]-20 && moddedList[i][0] < moddedList[j][0]+20) && ((moddedList[i][1] > moddedList[j][1]-20 && moddedList[i][1] < moddedList[j][1]+20) && (moddedList[i][2] > moddedList[j][2]-20 && moddedList[i][2] < moddedList[j][2]+20))){
                collectSimilar.push([moddedList[j][0], moddedList[j][1], moddedList[j][2]]);
                moddedList.splice(i, 1);
            }
        }
        collectSimilar.push([moddedList[i][0], moddedList[i][1], moddedList[i][2]]);

        collectSimilar.forEach(colour =>{
            // console.log(colour);
            h += colour[0];
            s += colour[1];
            l += colour[2];
        });

        h /= collectSimilar.length;
        s /= collectSimilar.length;
        l /= collectSimilar.length;

        refinedList.push([h, s, l]);
    }

    console.log(hslList);

    console.log(refinedList);

    // find 2 darkest & find 2 lightest
    lightness = refinedList.map(row => row[2]);
    lightness.sort(function(a, b){return a - b});

    console.log(lightness);

    var light1, light2, dark1, dark2;

    // how to get where in refinedList the lightness value appears ?
    // maybe an if loop ?
    for (i = 0; i < refinedList.length; i++){
        if (refinedList[i][2] == lightness[0]){
            r.style.setProperty("--bg1", `hsl(${refinedList[i][0]}deg, ${refinedList[i][1]}%, ${refinedList[i][2]}%)`);
            dark1 = refinedList[i];
            console.log(dark1+ ": bg1");
        }else if (refinedList[i][2] == lightness[1]){
            r.style.setProperty("--bg2", `hsl(${refinedList[i][0]}deg, ${refinedList[i][1]}%, ${refinedList[i][2]}%)`);
            dark2 = refinedList[i];
            console.log(dark2+ ": bg2");
        }else if (refinedList[i][2] == lightness[lightness.length -2]){
            r.style.setProperty("--text2", `hsl(${refinedList[i][0]}deg, ${refinedList[i][1]}%, ${refinedList[i][2]}%)`);
            light2 = refinedList[i];
            console.log(light2+ ": text2");
        }else if (refinedList[i][2] == lightness[lightness.length -1]){
            r.style.setProperty("--text1", `hsl(${refinedList[i][0]}deg, ${refinedList[i][1]}%, ${refinedList[i][2]}%)`);
            light1 = refinedList[i];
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

function showReason(){
    var text = why.querySelector("p");
    text.classList.remove("hide");
}