import express from "express";
import cors from "cors";
import pegawaiRoutes from "./api.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/pegawai", pegawaiRoutes);

app.listen(5000, () => console.log("http://localhost:5000"));
