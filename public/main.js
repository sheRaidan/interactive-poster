var header = document.querySelector("header");
//https://api.themoviedb.org/3/search/${type}?query=${name}&api_key=${API_KEY}

function getMedia(title, type){
    header.hidden = true;

    if(type == "movie"){
        fetch(`/movie/${title}`)
        .then(response => response.json)
        .then(data => {
            console.log(data.results[0].overview);
        })
        .catch(error => console.error(error));
    }else if(type == "tv"){
        fetch(`/tv/${title}`)
        .then(response => response.json)
        .then(data => {
            console.log(data.results[0].overview);
        })
        .catch(error => console.error(error));
    }
}