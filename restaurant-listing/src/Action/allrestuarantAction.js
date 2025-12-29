import axios from "axios";
import { base_url } from "../baseUrl";
import { FAIL, SUCCESS } from "../constants/allrestuarantConstant";

export const restuarantlistaction = () => async (dispatch) => {
  try {
    // API call
    const { data } = await axios.get(`${base_url}/restaurants`);
    console.log(data);

    dispatch({
      type: SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: FAIL,
      payload: error.message,
    });
  }
};
