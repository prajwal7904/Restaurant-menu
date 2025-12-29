import { combineReducers, createStore, applyMiddleware } from "redux";
import allrestuarantReducer from "./reducers/allrestuarantReducer";
import { thunk } from "redux-thunk";


const rootReducer = combineReducers({
  allrestuarants: allrestuarantReducer, // <- this key matters!
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;
