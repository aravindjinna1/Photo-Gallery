

export const ACTIONS = {
  TOGGLE_FAVOURITE: "TOGGLE_FAVOURITE",
};


export function loadFavourites() {
  try {
    const saved = localStorage.getItem("gallery_favourites");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function saveFavourites(favourites) {
  try {
    localStorage.setItem("gallery_favourites", JSON.stringify(favourites));
  } catch {
  }
}

export function favouritesReducer(state, action) {
  switch (action.type) {
    case ACTIONS.TOGGLE_FAVOURITE: {
      const alreadySaved = state.includes(action.payload);
      const next = alreadySaved
        ? state.filter((id) => id !== action.payload) 
        : [...state, action.payload];                

      saveFavourites(next);
      return next;
    }
    default:
      return state;
  }
}
