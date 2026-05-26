import axios from "axios";

const baseURL = "https://api.themoviedb.org/3/";
const api_key = "4b8f4e8e3501bad806af6cda70c0071a";

const instance = axios.create({ baseURL, params: { api_key } });

export default instance;
