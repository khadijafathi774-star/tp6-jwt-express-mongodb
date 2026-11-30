import express from 'express';
import mongoose from 'mongoose';
import router from './routes/book_routes.js';
import loginRoutes from './routes/login_routes.js';

const app = express();

app.use(express.json());

app.get("/", (req, resp) => {
  resp.send("Bienvenue dans notre API");
});

app.use("/api/books", router);
app.use("/", loginRoutes);

const mongoURI = "mongodb://127.0.0.1:27017/DB_CATALOGUE";

mongoose.connect(mongoURI)
  .then(() => {
    console.log("DB connected");
    app.listen(3000, () => {
      console.log("Server is running !");
    });
  })
  .catch((error) => {
    console.log("Erreur MongoDB :", error.message);
  });