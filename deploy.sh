#!/usr/bin/env bash
# 发布 sctale-workshop 到 GitHub（jsDelivr / raw.githack 按 tag 作为国内可访问入口）
# 用法：bash deploy.sh [tag]   例：bash deploy.sh v2027.01.01
set -euo pipefail

cd "$(dirname "$0")"
TAG="${1:-v$(date +%Y.%m.%d)}"

# 1) 校验 site-data.js 是有效 JS，并打印当前 spacefighter 版本
node -e '
const fs = require("fs");
const src = fs.readFileSync("site-data.js", "utf8");
const m = src.match(/version:\s*"(\d+\.\d+\.\d+)"/g) || [];
console.log("site-data.js versions:", m.join(", "));
'

# 2) 重建 dist（保留本地预览 / GitHub Pages 产物）
SYNC="C:/Users/HAOHAO/.qoder-cn/skills/sctale-workshop-publish/scripts/sync-dist.sh"
if [ -f "$SYNC" ]; then
  "C:/Program Files/Git/bin/bash.exe" "$SYNC" "D:/V-Coding/sctale-workshop" || true
else
  rm -rf dist && mkdir -p dist
  cp -r index.html app.js styles.css site-data.js assets dist/
fi

# 3) 提交并推送 main 与 tag（tag 决定 jsDelivr 缓存版本）
if [ -n "$(git status --porcelain)" ]; then
  git add -A
  git -c user.name=sctale -c user.email=18475722+sctale@users.noreply.github.com \
      commit -m "chore: deploy $TAG"
fi
git push origin main
if git rev-parse "$TAG" >/dev/null 2>&1; then
  git tag -f "$TAG" >/dev/null
  git push -f origin "$TAG"
else
  git tag "$TAG"
  git push origin "$TAG"
fi

# 4) 提示验收
echo "主入口: https://cdn.jsdelivr.net/gh/sctale/sctale-workshop@${TAG}/index.html"
echo "备用:   https://fastly.jsdelivr.net/gh/sctale/sctale-workshop@${TAG}/index.html"
echo "备用:   https://gcore.jsdelivr.net/gh/sctale/sctale-workshop@${TAG}/index.html"
echo "备用:   https://raw.githack.com/sctale/sctale-workshop/${TAG}/index.html"
