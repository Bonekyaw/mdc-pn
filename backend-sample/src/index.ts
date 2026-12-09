async function main(): Promise<void> {
  // Bootstrap first (creates .env / folders / DB) before loading the app,
  // so dotenv/config sees a real .env file.
  const { bootstrap } = await import("../db/bootstrap.js");
  await bootstrap();

  const { app } = await import("./app.js");
  const PORT = Number(process.env.PORT) || 8080;

  await new Promise<void>((resolve, reject) => {
    const server = app.listen(PORT, () => {
      console.log(`Server ready at: http://localhost:${PORT}`);
      resolve();
    });
    server.on("error", reject);
  });
}

main().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
