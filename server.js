import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log(path.join(__dirname,fileURLToPath, "dist"));
const app = express();
const port = process.env.PORT ?? 3001;

app.use(express.static(path.join(__dirname, "dist")));

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(port, () => {
  console.log(`Portfolio live at http://localhost:${port}`);
});
