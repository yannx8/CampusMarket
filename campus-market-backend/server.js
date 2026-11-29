const dotenv = require("dotenv");

dotenv.config();

const app = require("./app");
const appInstance = require("./app");

const PORT = process.env.PORT || 5000;

appInstance.listen(PORT, () => {
  console.log(`CampusMarket server is running live on port ${PORT}`);
});
