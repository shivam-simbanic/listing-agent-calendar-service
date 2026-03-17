import express from "express";
import getAgentBuyerPropertyEvents from "../controllers/event/get-agent-buyer-property-events";
import createAgentBuyerPropertyEvent from "../controllers/event/create-agent-buyer-property-event";
// import updateEventStatus from "../controllers/event/update-event-status";
import updateEvent from "../controllers/event/update-event";
import deleteEvent from "../controllers/event/delete-event";

const router = express.Router();

router.get("/", getAgentBuyerPropertyEvents);
router.post("/", createAgentBuyerPropertyEvent);
router.patch("/:id", updateEvent);
// router.put("/status/:id", updateEventStatus);
router.delete("/:id", deleteEvent);

export default router;
