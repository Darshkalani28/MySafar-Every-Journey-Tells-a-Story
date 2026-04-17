import express from "express";
import cookieParser from "cookie-parser";
import fs from "fs";
import path from "path";
import cors from "cors";
import { fileURLToPath } from "url";

import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import swaggerOptions from "./swagger_doc/swagger.js";

const app = express();

// Adding cors to safely connect Backend with Frontend
const corsOptions = {
  origin: "http://localhost:5173",
  allowedHeaders: ["Content-Type", "Authorization"],
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  credentials: true,
};
app.use(cors(corsOptions));

// ---------- FIX FOR __dirname IN ES MODULES ----------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ---------- MIDDLEWARES ----------
app.use(express.json({ limit: "16kb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "16kb",
  }),
);

app.use(express.static("public"));

app.use(cookieParser());

// ---------- SWAGGER ----------
const swaggerSpec = swaggerJSDoc(swaggerOptions);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ---------- AUTO LOAD ROUTES ----------
const routesPath = path.join(__dirname, "routes");

const loadRoutes = async () => {
  const files = fs.readdirSync(routesPath);

  for (const file of files) {
    if (file.endsWith(".routes.js")) {
      const routePath = path.join(routesPath, file);

      const routeModule = await import(`file://${routePath}`);

      const router = routeModule.default;

      if (router) {
        app.use("/api/v1", router);
      } else {
        console.warn(`Skipped ${file}: No router export found`);
      }
    }
  }
};

loadRoutes();

// ---------- DEFAULT ROUTE ----------
app.get("/", (req, res) => {
  res.redirect("/api-docs");
});

export default app;

// models -> controller -> routes -|>  doc{swagger} -> login
