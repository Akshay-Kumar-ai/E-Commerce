export const Base_Url =
  location.hostname === "localhost"
    ? "http://localhost:5000/api"
    : "/ecommerce/api";
