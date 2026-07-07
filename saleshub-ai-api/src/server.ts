import "dotenv/config";

import { app } from "./app";

const PORT = process.env.PORT || 3333;

app.listen(PORT, () => {
  console.log(`
🚀 ==============================
 AtendIA API
 Porta: ${PORT}
 Ambiente: ${process.env.NODE_ENV ?? "development"}
==============================
`);
});