import express from "express";
const app = express();

app.use(express.static("public"));
app.get('/', (req, res) => { res.redirect('/index.html') })

app.get("/movie/:title", (req, res) => {
    var url = new URL("https://api.themoviedb.org/3/search/movie");
    url.searchParams.set("query", req.params.title);
    url.searchParams.set("api_key", process.env.TMDB_API_KEY);

    fetch(url.href)
    .then(response => response.json())
    .then(json => res.send(json));
});

app.get("/tv/:title", (req, res) => {
    var url = new URL("https://api.themoviedb.org/3/search/tv");
    url.searchParams.set("query", req.params.title);
    url.searchParams.set("api_key", process.env.TMDB_API_KEY);

    fetch(url)
    .then(response => response.json())
    .then(json => res.send(json));
});

// for some reason using a second request isn't working so I'll just add the list of genres myself as a temporary measure

// app.get("/genre/movie/list", (req, res) => {
//     var url = new URL("https://api.themoviedb.org/3/genre/movie/list");
//     // url.searchParams.set("query", req.params.title);
//     url.searchParams.set("api_key", process.env.TMDB_API_KEY);

//     fetch(url)
//     .then(response => response.json())
//     .then(json => res.send(json));
// });

// app.get("/genre/tv/list", (req, res) => {
//     var url = new URL("https://api.themoviedb.org/3/genre/tv/list");
//     // url.searchParams.set("query", req.params.title);
//     url.searchParams.set("api_key", process.env.TMDB_API_KEY);

//     fetch(url)
//     .then(response => response.json())
//     .then(json => res.send(json));
// });

app.get('/', (req, res) => {
  res.send('API is running');
});

const port = 3000
// app.listen(...): starts the web server and prints a message when it's ready.
// You can then open the URL in your browser to use the app locally.
app.listen(port, () => {
    console.log(`Express is live at http://localhost:${port}`)
})

// module.exports = app;