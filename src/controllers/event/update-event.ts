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

    const {
      start_at,
      end_at,
      notes,
      status,
      google_event_id,
    }: Partial<IAgentBuyerPropertyEvent> = req.body;

    const currentEvent = await AgentBuyerPropertyEvent.findById(id);

    if (!currentEvent) {
      res.status(404).json({ status: false, message: "Event not found" });
      return;
    }

    const validStatuses = ["rejected", "accepted"];

    if (status && !validStatuses.includes(status)) {
      res.status(400).json({ status: false, message: "Invalid status" });
      return;
    }

    const isStartAtChanged =
      start_at &&
      new Date(start_at).getTime() !==
        new Date(currentEvent.start_at).getTime();
    const isEndAtChanged =
      end_at &&
      new Date(end_at).getTime() !== new Date(currentEvent.end_at).getTime();
    const isNotesChanged = notes !== undefined && notes !== currentEvent.notes;
    const isStatusChanged =
      status !== undefined && status !== currentEvent.status;
    const isGoogleEventIDChanged =
      google_event_id !== undefined &&
      google_event_id !== currentEvent.google_event_id;

    if (isStartAtChanged) currentEvent.start_at = start_at;
    if (isEndAtChanged) currentEvent.end_at = end_at;
    if (isNotesChanged) currentEvent.notes = notes;
    if (isStatusChanged) currentEvent.status = status;
    if (isGoogleEventIDChanged) currentEvent.google_event_id = google_event_id;

    if (
      isStartAtChanged ||
      isEndAtChanged ||
      isNotesChanged ||
      isStatusChanged ||
      isGoogleEventIDChanged
    ) {
      currentEvent.updated_at = new Date();
      if (isStartAtChanged || isEndAtChanged) {
        currentEvent.status = "pending";
      }
    }

    const updatedEvent = await currentEvent.save();

    res.status(200).json({
      status: true,
      message: "Event updated successfully",
      data: updatedEvent,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: false, message: "Internal Server Error" });
  }
};

export default updateEvent;
