import { Request, Response } from "express";
import AgentBuyerPropertyEventModel, {
  IAgentBuyerPropertyEvent,
} from "../../models/agent-buyer-property-event";
import { isValidObjectId } from "../../helpers/common";
import {
  isAgentExistsById,
  isBuyerExistsById,
  isPropertyExistsById,
} from "../../helpers/validation/auth-validator";
import { validateAgentBuyerPropertyEvent } from "../../helpers/validation/agent-buyer-property-event-validator";

const createAgentBuyerPropertyEvent = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { error } = validateAgentBuyerPropertyEvent(req.body);
    if (error) {
      res
        .status(400)
        .json({ status: false, message: error.details[0].message });
      return;
    }

    const { agent_id, buyer_id, property_id } = req.body;

    if (!isValidObjectId(agent_id) || !(await isAgentExistsById(agent_id))) {
      res.status(400).json({
        status: false,
        message: "Invalid Agent ID or Agent not found with given ID",
      });
      return;
    }

    if (!isValidObjectId(buyer_id) || !(await isBuyerExistsById(buyer_id))) {
      res.status(400).json({
        status: false,
        message: "Invalid Buyer ID or Buyer not found with given ID",
      });
      return;
    }

    if (
      !isValidObjectId(property_id) ||
      !(await isPropertyExistsById(property_id))
    ) {
      res.status(400).json({
        status: false,
        message: "Invalid Property ID or Property not found with given ID",
      });
      return;
    }

    const agentBuyerPropertyEvent: IAgentBuyerPropertyEvent =
      new AgentBuyerPropertyEventModel(req.body);
    const savedAgentBuyerPropertyEvent = await agentBuyerPropertyEvent.save();

    res.status(201).json({
      status: true,
      message: "Agent Buyer Property Event created successfully",
      data: savedAgentBuyerPropertyEvent,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: false, message: "Internal Server Error" });
  }
};

export default createAgentBuyerPropertyEvent;
