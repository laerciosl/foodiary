import axios from "axios";

export const httpClient = axios.create({
  baseURL: "https://b7vz5j6ag1.execute-api.sa-east-1.amazonaws.com",
});
