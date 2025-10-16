const appReducer = (state, action) => {
  const { payload, type } = action;

  switch (type) {
    case "GET_ATHLETES":
      return {
        ...state,
        athletes: payload,
        loading: false,
        error: null,
      };

    case "GET_ATHLETE":
      return {
        ...state,
        selectedAthlete: payload,
      };

    case "DELETE_ATHLETE":
      return {
        ...state,
        athletes: state.athletes.filter((athlete) => athlete.id !== payload),
      };

    case "ADD_ATHLETE":
      return {
        ...state,
        athletes: [payload, ...state.athletes],
      };

    case "UPDATE_ATHLETE":
      return {
        ...state,
        athletes: state.athletes.map((athlete) =>
          athlete.id === payload.id ? payload : athlete
        ),
      };

    case "ATHLETE_ERROR":
      return {
        ...state,
        loading: false,
        error: payload,
      };

    default:
      return state;
  }
};

export default appReducer;
