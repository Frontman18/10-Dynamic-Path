const express = require("express");
const hostRouter = express.Router();
const hostController = require('../controllers/hostcontrollers');

hostRouter.get("/add-home", hostcontroller.getAddHome);
hostRouter.post("/add-home", hostController.postAddHome);
hostRouter.post("host-homes", hostController.getHostHome);
hostRouter.post("edit-home/:homeId", hostController.getEditHome);
hostRouter.post("edit-home", hostController.postEditHome);

exports.hostRouter = hostRouter;

