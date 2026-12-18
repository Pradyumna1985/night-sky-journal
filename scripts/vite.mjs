import react from "@vitejs/plugin-react";
import { build, createServer, preview } from "vite";

const command = process.argv[2];
const requestedBase = process.env.VITE_BASE_PATH || "/";
const base = requestedBase.endsWith("/") ? requestedBase : requestedBase + "/";
const root = process.cwd();
const options = {
  configFile: false,
  root,
  base,
  plugins: [react()],
};

if (command === "dev") {
  const server = await createServer({
    ...options,
    server: {
      host: process.env.HOST || "127.0.0.1",
    },
  });
  await server.listen();
  server.printUrls();
} else if (command === "build") {
  await build(options);
} else if (command === "preview") {
  const server = await preview({
    ...options,
    preview: {
      host: process.env.HOST || "127.0.0.1",
    },
  });
  server.printUrls();
} else {
  throw new Error("Choose one of: dev, build, preview.");
}
