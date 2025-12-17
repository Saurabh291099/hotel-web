import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { handleGetRooms, handleGetRoom } from "./routes/rooms";
import { handleGetOffers } from "./routes/offers";
import { handleSearch } from "./routes/search";
import { handleCreateReservation } from "./routes/reservations";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Hotel API routes
  app.get("/api/rooms", handleGetRooms);
  app.get("/api/rooms/:id", handleGetRoom);
  app.get("/api/offers", handleGetOffers);
  app.get("/api/search", handleSearch);
  app.post("/api/reservations", handleCreateReservation);

  return app;
}
