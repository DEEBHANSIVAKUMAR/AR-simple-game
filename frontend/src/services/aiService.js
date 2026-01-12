import axios from "axios";

export const getAim = async () => {
  const res = await axios.get("http://localhost:8000/aim");
  return res.data;
};
