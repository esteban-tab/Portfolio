import fs from "fs";

["package-lock.json", "yarn.lock"].forEach((f) => {
  if (fs.existsSync(f)) fs.unlinkSync(f);
});

const userAgent = process.env.npm_config_user_agent || "";
const execPath = process.env.npm_execpath || "";

const isPnpm =
  userAgent.startsWith("pnpm/") ||
  execPath.toLowerCase().includes("pnpm");

if (!isPnpm) {
  console.error("Use pnpm instead");
  process.exit(1);
}