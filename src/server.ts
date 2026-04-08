import app from "./app";
import { env } from "./config/environment";

// ============================================================================
// SERVER INITIALIZATION
// ============================================================================
app.listen(env.PORT, () => {
  console.log(`Server running on: http://localhost:${env.PORT}`);
});
