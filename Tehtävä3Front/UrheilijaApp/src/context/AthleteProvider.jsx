import React, { useEffect, useReducer } from "react";
import axios from "axios";
import { AthleteContext } from "./AthleteContext";
import appReducer from "./AppReducer";

const initialState = {
  athletes: [],
  loading: true,
  error: null,
  selectedAthlete: null,
};

const API_URL = "http://localhost:3001/api/athletes";

export const AthleteProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const fetchAthletes = async () => {
    try {
      const response = await axios.get(API_URL);
      dispatch({
        type: "GET_ATHLETES",
        payload: response.data,
      });
    } catch (err) {
      console.error("Virhe urheilijoiden haussa:", err);
      dispatch({
        type: "ATHLETE_ERROR",
        payload: "Urheilijoiden haku epäonnistui.",
      });
    }
  };

  useEffect(() => {
    fetchAthletes();
  }, []);

  const addAthlete = async (newAthleteData) => {
    try {
      const response = await axios.post(API_URL, newAthleteData);
      dispatch({
        type: "ADD_ATHLETE",
        payload: response.data,
      });
      await fetchAthletes(); //päivitä
    } catch (err) {
      console.error("Virhe urheilijan lisäämisessä:", err);
      dispatch({
        type: "ATHLETE_ERROR",
        payload: "Urheilijan lisääminen epäonnistui.",
      });
    }
  };

  const deleteAthlete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      dispatch({
        type: "DELETE_ATHLETE",
        payload: id,
      });
      await fetchAthletes(); //päivitä
    } catch (err) {
      console.error("Virhe urheilijan poistamisessa:", err);
      dispatch({
        type: "ATHLETE_ERROR",
        payload: "Urheilijan poistaminen epäonnistui.",
      });
    }
  };

  const updateAthlete = async (id, updatedData) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, updatedData);
      dispatch({
        type: "UPDATE_ATHLETE",
        payload: response.data,
      });
      await fetchAthletes();
    } catch (err) {
      console.error("Virhe urheilijan päivittämisessä:", err);
      dispatch({
        type: "ATHLETE_ERROR",
        payload: "Urheilijan päivittäminen epäonnistui.",
      });
    }
  };

  const value = {
    ...state,
    addAthlete,
    deleteAthlete,
    updateAthlete,
  };

  return (
    <AthleteContext.Provider value={value}>{children}</AthleteContext.Provider>
  );
};
