import fs from "fs";

["package-lock.json", "yarn.lock"].forEach((f) => {
  if (fs.existsSync(f)) fs.unlinkSync(f);
});

if (!process.env.npm_config_user_agent?.startsWith("pnpm/")) {
  console.error("Use pnpm instead");
  process.exit(1);
}