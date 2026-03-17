import { Request, Response } from "express";
import agentBuyerPropertyEventModal, {
  IAgentBuyerPropertyEvent,
} from "../../models/agent-buyer-property-event";

const updateEventStatus = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const { status }: IAgentBuyerPropertyEvent = req.body;

    if (!status) {
      res.status(400).json({ status: false, message: "status is required" });
      return;
    }

    const validStatuses = ["rejected", "accepted"];

    if (!validStatuses.includes(status)) {
      res.status(400).json({ status: false, message: "Invalid status" });
      return;
    }

    const event: IAgentBuyerPropertyEvent | null =
      await agentBuyerPropertyEventModal.findOneAndUpdate(
        { _id: id },
        { status: status },
        { new: true }
      );

    if (!event) {
      res.status(404).json({
        status: false,
        message: "Event not found",
      });
      return;
    }

    res.status(200).json({
      status: true,
      message: `Event ${status} successfully`,
      data: event,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: false, message: "Internal Server Error" });
  }
};

export default updateEventStatus;
