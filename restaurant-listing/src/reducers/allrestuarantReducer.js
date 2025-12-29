import { FAIL, SUCCESS } from "../constants/allrestuarantConstant";

const allrestuarantReducer = (state = { allrestuarants: [] }, action) => {
  switch (action.type) {
    case SUCCESS:
      return {
        ...state, // in case you add other state values in future
        allrestuarants: action.payload,
      };

    case FAIL:
      return {
        ...state,
        allrestuarants: [], // could also optionally add error info
      };

    default:
      return state;
  }
};

export default allrestuarantReducer;
