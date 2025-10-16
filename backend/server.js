//Tuodaan tarvittavat moduulit
import express, { json } from "express";
import cors from "cors";
import "dotenv/config";

//Tuodaan reitit
import athletesRoutes from "./routes/athletesRoutes.js";

//Luodaan Express-sovellus
const app = express();

//Middlewaret
app.use(cors()); // Sallii yhteydet eri domaineista
app.use(json()); // Mahdollistaa JSON-bodyt pyynnöissä

//Pääreitit
app.use("/api/athletes", athletesRoutes);

// Api toimiiko vai ei
app.get("/", (req, res) => {
  res.send("API toimii!");
});

//Käynnistetään palvelin
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(` Serveri käynnissä portissa ${PORT}`);
});
