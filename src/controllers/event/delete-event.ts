import { Request, Response } from "express";
import AgentBuyerPropertyEvent from "../../models/agent-buyer-property-event";

const deleteEvent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const deletedEvent = await AgentBuyerPropertyEvent.findByIdAndDelete(id);

    if (!deletedEvent) {
      res
        .status(404)
        .json({ status: false, message: "Event not found or already deleted" });
      return;
    }

    res.status(200).json({
      status: true,
      message: "Event deleted successfully",
      data: deletedEvent,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: false, message: "Internal Server Error" });
  }
};

export default deleteEvent;
