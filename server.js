import express from "express";
const app = express();
app.use(express.static("public"));

app.get("/movie/:title", (req, res) => {
    var url = new URL("https://api.themoviedb.org/3/search/movie");
    url.searchParams.set("query", req.params.title);
    url.searchParams.set("api_key", process.env.TMDB_API_KEY);
});