export const initialState = [];

export function favoritesReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_FAVORITE":
      const exists = state.find(
        (photo) => String(photo.id) === String(action.payload.id),
      );

      if (exists) {
        return state.filter(
          (photo) => String(photo.id) !== String(action.payload.id),
        );
      }

      return [...state, action.payload];

    default:
      return state;
  }
}
