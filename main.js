function getMedia(name, type){
    var url = `https://api.themoviedb.org/3/search/${type}?query=${name}&api_key=${TMDB_API_KEY}`;
    loadMedia(url);
}

async function loadMedia(link){
    try{
        var response = await fetch(link);
        if (!response.ok){
            throw new Error('Unable to find media. Please try again later.');
        }

        var results = await response.json();

        console.log(results.results[0].overview);
    }catch (error){
        console.log(error);
    }
}