import Joi from "joi";
import { IAgentBuyerPropertyEvent } from "../../models/agent-buyer-property-event";

export function validateAgentBuyerPropertyEvent(
  reqBody: IAgentBuyerPropertyEvent,
  isEdit: boolean = false
) {
  let eventSchema;
  if (isEdit) {
    eventSchema = Joi.object({
      start_at: Joi.date().iso().optional(),
      end_at: Joi.date()
        .iso()
        .min(
          Joi.ref("start_at", {
            adjust: (value) => new Date(value).getTime() + 30 * 60 * 1000,
          })
        )
        .optional(),
      notes: Joi.string().allow("").optional(),
      status: Joi.string().valid("pending", "accepted", "rejected").optional(),
      google_event_id: Joi.string().optional(),
    });
  } else {
    eventSchema = Joi.object({
      agent_id: Joi.string().required(),
      buyer_id: Joi.string().required(),
      property_id: Joi.string().required(),
      start_at: Joi.date().iso().required(),
      end_at: Joi.date()
        .iso()
        .min(
          Joi.ref("start_at", {
            adjust: (value) => new Date(value).getTime() + 30 * 60 * 1000,
          })
        )
        .required(),
      location: Joi.string().required(),
      status: Joi.string().valid("pending", "accepted", "rejected"),
      title: Joi.string().required(),
      notes: Joi.string().allow(""),
    });
  }

  return eventSchema.validate(reqBody);
}
