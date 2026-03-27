import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import attractionsRoutes from "./routes/attractions.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// route
app.use("/api/attractions", attractionsRoutes);

// health check
app.get("/", (req, res) => {
  res.json({ message: "API running" });
});

// start server เฉพาะ dev
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 3333;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// export สำหรับ Vercel
export default app;