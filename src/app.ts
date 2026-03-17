import express from "express";
import * as dotenv from "dotenv";
import agentBuyerPropertyEventRoutes from "./routes/agent-buyer-property-event-routes";
import { connectToDB } from "./config/db";
import passport from "./config/passport";
import { authMiddleware } from "./helpers/auth-helper";

const app = express();

connectToDB();

dotenv.config();

app.use(passport.initialize());

app.use(express.json());

app.use("/api/event", authMiddleware, agentBuyerPropertyEventRoutes);

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(
    `Server is running on ${process.env.BACKEND_API_ENDPOINT}:${PORT}`
  );
});
