import Athlete from "../models/Athlete.js";

// Hae kaikki urheilijat
export async function getAllAthletes(req, res) {
  try {
    const athletes = await Athlete.getAll();
    res.json(athletes);
  } catch (err) {
    console.error("Virhe urheilijoiden haussa:", err);
    res.status(500).json({ error: "Tietojen haku epäonnistui" });
  }
}

// Hae yksi urheilija ID:n perusteella
export async function getAthleteById(req, res) {
  try {
    const { id } = req.params;
    const athlete = await Athlete.getAthleteById(id);
    if (!athlete) {
      return res.status(404).json({ error: "Urheilijaa ei löytynyt" });
    }
    res.json(athlete);
  } catch (err) {
    console.error("Virhe urheilijan haussa:", err);
    res.status(500).json({ error: "Tietojen haku epäonnistui" });
  }
}

// Luo uusi urheilija
export async function createAthlete(req, res) {
  try {
    const data = req.body;

    const newAthlete = await Athlete.createNewAthlete(data);
    res.status(201).json(newAthlete);
  } catch (err) {
    console.error("Virhe urheilijan luonnissa:", err);
    res.status(500).json({ error: "Urheilijan luonti epäonnistui" });
  }
}

// Päivitä urheilijan tiedot
export async function updateAthlete(req, res) {
  try {
    const { id } = req.params;
    const data = req.body;
    const updatedAthlete = await Athlete.updateAthleteById(id, data);
    if (!updatedAthlete) {
      return res.status(404).json({ error: "Urheilijaa ei löytynyt" });
    }
    res.json(updatedAthlete);
  } catch (err) {
    console.error("Virhe urheilijan päivityksessä:", err);
    res.status(500).json({ error: "Urheilijan päivitys epäonnistui" });
  }
}

// Poista urheilija
export async function deleteAthlete(req, res) {
  try {
    const { id } = req.params;
    const deleted = await Athlete.deleteAthleteById(id);
    if (!deleted) {
      return res.status(404).json({ error: "Urheilijaa ei löytynyt" });
    }
    res.status(204).send(); // onnistui, ei sisältöä
  } catch (err) {
    console.error("Virhe urheilijan poistossa:", err);
    res.status(500).json({ error: "Urheilijan poisto epäonnistui" });
  }
}
