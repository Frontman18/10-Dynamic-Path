const express = require("express");
const storeController = require('../controllers/storeController');
const storeRouter = express.Router();

storeRouter.get("/", storeController.getindex);
storeRouter.get("/homes", storeController.getHomes);
storeRouter.get("/homes/:homeId", storeController.getHomeDetails);
storeRouter.get("/favourites", storeController.getFavourites);
storeRouter.Post("/favourites", storeController.PostAddFavourites);
storeRouter.Post("favourites/delete/:hob", storeController.PostAddFavourites);

module.exports = storeRouter;





