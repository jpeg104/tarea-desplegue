require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { init } = require("./db");
const { requireAuth } = require("./middleware/auth");

init();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/productos", requireAuth, require("./routes/productos"));
app.use("/api/categorias", requireAuth, require("./routes/categorias"));
app.use("/api/clientes", requireAuth, require("./routes/clientes"));
app.use("/api/ventas", requireAuth, require("./routes/ventas"));
app.use("/api/reportes", requireAuth, require("./routes/reportes"));

app.get("/api/health", (req, res) => res.json({ ok: true, service: "herramientas-master-api" }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Herramientas Master API escuchando en puerto ${PORT}`));
