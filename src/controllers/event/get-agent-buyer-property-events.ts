import { Request, Response } from "express";
import AgentBuyerPropertyEventModel, {
  IAgentBuyerPropertyEvent,
} from "../../models/agent-buyer-property-event";
import { FilterQuery, Types } from "mongoose";

const getAgentBuyerPropertyEvents = async (req: Request, res: Response) => {
  try {
    const { agent_id, buyer_id, property_id, page, page_size } = req.query;

    let query: FilterQuery<IAgentBuyerPropertyEvent> = {};

    if (property_id) {
      query.property_id = new Types.ObjectId(property_id as string);
    }

    if (agent_id && buyer_id) {
      query = {
        $and: [
          { agent_id: new Types.ObjectId(agent_id as string) },
          { buyer_id: new Types.ObjectId(buyer_id as string) },
        ],
      };
    } else {
      if (agent_id) {
        query.agent_id = new Types.ObjectId(agent_id as string);
      }

      if (buyer_id) {
        query.buyer_id = new Types.ObjectId(buyer_id as string);
      }
    }

    const pageNum = parseInt(page as string) || 1;
    const size = parseInt(page_size as string) || 10;

    const skip = (pageNum - 1) * size;

    const agentBuyerPropertyEvents =
      await AgentBuyerPropertyEventModel.aggregate([
        {
          $match: query,
        },
        {
          $sort: { created_at: -1 },
        },
        {
          $skip: skip,
        },
        {
          $limit: size,
        },
        {
          $lookup: {
            from: "properties",
            localField: "property_id",
            foreignField: "_id",
            as: "property",
          },
        },
        {
          $lookup: {
            from: "agents",
            localField: "agent_id",
            foreignField: "_id",
            as: "agent",
          },
        },
        {
          $lookup: {
            from: "buyers",
            localField: "buyer_id",
            foreignField: "_id",
            as: "buyer",
          },
        },
        {
          $unwind: "$property",
        },
        {
          $unwind: "$agent",
        },
        {
          $unwind: "$buyer",
        },
        {
          $match: { "property.is_deleted": false },
        },
        {
          $project: {
            _id: 1,
            agent_id: 1,
            buyer_id: 1,
            start_at: 1,
            end_at: 1,
            location: 1,
            status: 1,
            title: 1,
            notes: 1,
            created_at: 1,
            updated_at: 1,
            agent: { first_name: 1, last_name: 1 },
            buyer: { first_name: 1, last_name: 1 },
            property: 1,
            google_event_id: 1,
          },
        },
      ]);

    const filteredAgentBuyerPropertyEvents = agentBuyerPropertyEvents.filter(
      (property) => property.property_id !== null
    );

    return res
      .status(200)
      .json({ status: true, data: filteredAgentBuyerPropertyEvents });
  } catch (error) {
    console.error("Error getting messages:", error);
    return res
      .status(500)
      .json({ status: false, message: "Internal server error" });
  }
};

export default getAgentBuyerPropertyEvents;
