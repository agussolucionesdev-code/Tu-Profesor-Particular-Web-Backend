import app from "./app";

// ============================================================================
// SERVER INITIALIZATION
// ============================================================================
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on: http://localhost:${PORT}`);
});
