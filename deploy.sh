#!/usr/bin/env bash
# 发布 SCTale 工坊到 Cloudflare Pages（唯一线上入口）
# 流程：校验 site-data.js -> 生成兼容 xhtml -> 提交并推送 main -> Cloudflare Pages 部署 -> 检查固定主入口
set -euo pipefail
cd "$(dirname "$0")"

echo "== 1) 生成兼容 xhtml（历史文件，仅保留同步）"
python build_xhtml.py

echo "== 2) 校验 site-data.js"
node -e '
const fs = require("fs"), vm = require("vm");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync("site-data.js", "utf8"), ctx);
const d = ctx.window.SCTALE_WORKSHOP;
if (!d || !Array.isArray(d.projects) || !d.projects.length) throw new Error("site-data.js invalid");
console.log("projects:", d.projects.length, "spacefighter:", (d.projects.find(p => p.id === "spacefighter") || {}).release?.version);
'

echo "== 3) 提交并推送 main"
if [ -n "$(git status --porcelain)" ]; then
  git add -A
  git -c user.name=sctale -c user.email=18475722+sctale@users.noreply.github.com commit -m "site: deploy $(date +%Y.%m.%d-%H%M)"
fi
git push origin main

echo "== 4) 部署 Cloudflare Pages"
CF_ENV_FILE="${CF_ENV_FILE:-../ai_key.env}"
if [ ! -f "$CF_ENV_FILE" ]; then
  echo "缺少 Cloudflare 凭据文件: $CF_ENV_FILE" >&2
  exit 1
fi
CF_KEY=$(grep -E '^[[:space:]]*Cloudflare_Pages_KEY[[:space:]]*=' "$CF_ENV_FILE" | tail -n 1 | sed -E 's/^[^=]*=[[:space:]]*//; s/^["'\'']//; s/["'\'']$//; s/[[:space:]]+$//')
CF_ACCT=$(grep -E '^[[:space:]]*Cloudflare_PagesID[[:space:]]*=' "$CF_ENV_FILE" | tail -n 1 | sed -E 's/^[^=]*=[[:space:]]*//; s/^["'\'']//; s/["'\'']$//; s/[[:space:]]+$//')
if [ -z "$CF_KEY" ] || [ -z "$CF_ACCT" ]; then
  echo "Cloudflare 凭据不完整（需要 Cloudflare_Pages_KEY 和 Cloudflare_PagesID）" >&2
  exit 1
fi
if ! command -v npx >/dev/null 2>&1; then
  echo "缺少 npx，无法调用 wrangler 部署 Cloudflare Pages" >&2
  exit 1
fi

CF_STAGE_DIR="$(pwd -W 2>/dev/null || pwd)/.cf-deploy-stage"
trap 'rm -rf "$CF_STAGE_DIR"' EXIT
rm -rf "$CF_STAGE_DIR"
mkdir -p "$CF_STAGE_DIR"
while IFS= read -r f; do
  case "$f" in
    specs/*|README*|deploy.sh|build_xhtml.py|site-data.js.bak*|.git*|dist/*) continue ;;
  esac
  if [ -f "$f" ]; then
    mkdir -p "$CF_STAGE_DIR/$(dirname "$f")"
    cp "$f" "$CF_STAGE_DIR/$f"
  fi
done < <(git ls-files)

( cd "$CF_STAGE_DIR" && CLOUDFLARE_API_TOKEN="$CF_KEY" CLOUDFLARE_ACCOUNT_ID="$CF_ACCT" CI=true npx --yes wrangler@latest pages deploy . --project-name sctale-workshop --branch main --commit-dirty=true ) || {
  echo "Cloudflare Pages 部署失败" >&2
  exit 1
}

echo "== 5) 检查 Cloudflare 固定主入口"
PRIMARY_URL="https://sctale-workshop.pages.dev/"
sleep 2
echo "主入口检查: $(curl -s -o /dev/null -w '%{http_code} %{content_type}' "$PRIMARY_URL" || true)"
echo "固定主入口（唯一线上入口）: $PRIMARY_URL"
echo "验收: python \"C:/Users/HAOHAO/.agents/skills/sctale-workshop-publish/scripts/verify.py\""
echo "若浏览器仍显示旧版，请强制刷新（Ctrl+F5）。"
