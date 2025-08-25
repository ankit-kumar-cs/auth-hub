import express from 'express';
console.log('Creating the server');
const hello = "hello world";
console.log(hello);
const port = 6001;
const app = express();
app.use((req, res) => {
    res.send("Hello world");
});
app.listen(port, () => {
    console.log('Server is listening on ', port);
});
