import { Request, Response } from "express";
import AgentBuyerPropertyEvent, {
  IAgentBuyerPropertyEvent,
} from "../../models/agent-buyer-property-event";
import { validateAgentBuyerPropertyEvent } from "../../helpers/validation/agent-buyer-property-event-validator";

const updateEvent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { error } = validateAgentBuyerPropertyEvent(req.body, true);
    if (error) {
      res
        .status(400)
        .json({ status: false, message: error.details[0].message });
      return;
    }

    const { start_at, end_at, notes }: Partial<IAgentBuyerPropertyEvent> =
      req.body;

    const updateFields: Partial<IAgentBuyerPropertyEvent> = {
      start_at,
      end_at,
      notes,
      updated_at: new Date(),
    };

    const event: IAgentBuyerPropertyEvent | null =
      await AgentBuyerPropertyEvent.findOneAndUpdate(
        { _id: id },
        updateFields,
        {
          new: true,
        }
      );

    if (!event) {
      res.status(404).json({ status: false, message: "Event not found" });
      return;
    }

    res.status(200).json({
      status: true,
      message: "Event updated successfully",
      data: event,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: false, message: "Internal Server Error" });
  }
};

export default updateEvent;
