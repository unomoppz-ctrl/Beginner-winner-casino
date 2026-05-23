const initialState = {
  balance: 1000,
  totalWagered: 0,
  totalWon: 0,
  houseEarnings: 0,
  gameHistory: [],
};

const playerReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_BALANCE':
      return {
        ...state,
        balance: action.payload,
      };
    case 'PLACE_BET':
      const houseCommission = action.payload * 0.05;
      return {
        ...state,
        balance: state.balance - action.payload,
        totalWagered: state.totalWagered + action.payload,
        houseEarnings: state.houseEarnings + houseCommission,
      };
    case 'WIN_BET':
      return {
        ...state,
        balance: state.balance + action.payload,
        totalWon: state.totalWon + action.payload,
      };
    case 'ADD_GAME_HISTORY':
      return {
        ...state,
        gameHistory: [action.payload, ...state.gameHistory],
      };
    case 'RESET_GAME':
      return initialState;
    default:
      return state;
  }
};

export default playerReducer;
