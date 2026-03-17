import mongoose, { Schema, Types, Document } from "mongoose";

export interface IAgentBuyerPropertyEvent extends Document {
  original_event_id: string;
  agent_id: Types.ObjectId;
  buyer_id: Types.ObjectId;
  property_id: Types.ObjectId;
  start_at: Date;
  end_at: Date;
  location: string;
  google_event_id: string;
  status: "pending" | "accepted" | "rejected";
  title: string;
  notes: string;
  created_at: Date;
  updated_at: Date;
}

const AgentBuyerPropertyEventSchema: Schema = new Schema({
  original_event_id: { type: String },
  agent_id: { type: Types.ObjectId, ref: "Agent", required: true },
  buyer_id: { type: Types.ObjectId, ref: "Buyer", required: true },
  property_id: { type: Types.ObjectId, ref: "Property", required: true },
  start_at: { type: Date, required: true },
  end_at: { type: Date, required: true },
  location: { type: String, required: true },
  google_event_id: { type: String },
  status: {
    type: String,
    enum: ["pending", "accepted", "rejected"],
    default: "pending",
  },
  title: { type: String, required: true },
  notes: { type: String },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

const AgentBuyerPropertyEvent = mongoose.model<IAgentBuyerPropertyEvent>(
  "AgentBuyerPropertyEvent",
  AgentBuyerPropertyEventSchema
);

export default AgentBuyerPropertyEvent;
