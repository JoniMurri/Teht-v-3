import { Router } from "express";

import {
  getAllAthletes,
  createAthlete,
  getAthleteById,
  updateAthlete,
  deleteAthlete,
} from "../controllers/AthletesController.js";

const router = Router();

//Hae kaikki urheilijat tai lisää uusi
router
  .route("/")
  .get(getAllAthletes) // GET /api/athletes
  .post(createAthlete); // POST /api/athletes

//Hae, päivitä tai poista urheilija ID:n perusteella
router
  .route("/:id")
  .get(getAthleteById) // GET /api/athletes/:id
  .put(updateAthlete) // PUT /api/athletes/:id
  .delete(deleteAthlete); // DELETE /api/athletes/:id

export default router;
