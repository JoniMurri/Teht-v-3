import pool from "../config/db.js";

class Athlete {
  constructor({
    id,
    first_name,
    last_name,
    nick_name,
    birth_date,
    weight,
    image_url,
    sport,
    achievements,
  }) {
    this.id = id;
    this.firstName = first_name;
    this.lastName = last_name;
    this.nickName = nick_name;
    this.birthDate = birth_date;
    this.weight = weight;
    this.imageUrl = image_url;
    this.sport = sport;
    this.achievements = achievements;
  }

  // Hae kaikki
  static async getAll() {
    const [rows] = await pool.query("SELECT * FROM athletes");
    return rows.map((row) => new Athlete(row));
  }

  // Hae Id:n perusteella
  static async getAthleteById(id) {
    const [rows] = await pool.query("SELECT * FROM athletes WHERE id = ?", [
      id,
    ]);
    if (rows.length === 0) return null;
    return new Athlete(rows[0]);
  }

  // Poista urheilija id:n perusteella
  static async deleteAthleteById(id) {
    try {
      const [result] = await pool.query("DELETE FROM athletes WHERE id = ?", [
        id,
      ]);
      if (result.affectedRows === 0) {
        return false;
      }
      return true;
    } catch (err) {
      console.error("Deleting failed", err);
      throw err;
    }
  }

  // Päivitä urheilija id:n perusteella
  static async updateAthleteById(id, data) {
    try {
      const {
        first_name,
        last_name,
        nick_name,
        birth_date,
        weight,
        image_url,
        sport,
        achievements,
      } = data;

      const [result] = await pool.query(
        `UPDATE athletes SET
        first_name = ?,
        last_name = ?,
        nick_name = ?,
        birth_date = ?,
        weight = ?,
        image_url = ?,
        sport = ?,
        achievements = ?
       WHERE id = ?`,
        [
          first_name,
          last_name,
          nick_name,
          birth_date,
          weight,
          image_url,
          sport,
          achievements,
          id,
        ]
      );

      if (result.affectedRows === 0) {
        return null;
      }

      const [rows] = await pool.query("SELECT * FROM athletes WHERE id = ?", [
        id,
      ]);
      return new Athlete(rows[0]);
    } catch (err) {
      console.error("Päivitys epäonnistui:", err);
      throw err;
    }
  }

  // Luo uusi urheilija
  static async createNewAthlete({
    first_name,
    last_name,
    nick_name,
    birth_date,
    weight,
    image_url,
    sport,
    achievements,
  }) {
    try {
      const sql = `
        INSERT INTO athletes (first_name, last_name, nick_name, birth_date, weight, image_url, sport, achievements)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `;
      const [result] = await pool.query(sql, [
        first_name,
        last_name,
        nick_name,
        birth_date,
        weight,
        image_url,
        sport,
        achievements,
      ]);
      return {
        id: result.insertId,
        first_name,
        last_name,
        nick_name,
        birth_date,
        weight,
        image_url,
        sport,
        achievements,
      };
    } catch (err) {
      console.error("Uuden urheilijan luominen epäonnistui:", err);
      throw err;
    }
  }
}

export default Athlete;
export const { getAll, createNewAthlete, updateAthleteById } = Athlete;
