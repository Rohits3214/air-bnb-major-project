const express = require("express");
const app = express();
const mongoose = require("mongoose");



main()
.then(() => {
    console.log("Connected to DB");
})
.catch((err) => {
    console.error( err);
});

async function main() {
    await mongoose.connect( "mongodb://127.0.0.1:27017/wanderlust");
}
app.get("/", (req,res) => {
    res.send("Hello World");
});

app.listen(8080, () => {
    console.log("Server is running on port 8080");
});
