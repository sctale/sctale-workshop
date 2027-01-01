#!/usr/bin/env bash
# 发布 sctale-workshop 到 GitHub（jsDelivr 按 tag 提供国内可访问入口，入口文件为 index.xhtml）
# 用法：bash deploy.sh [tag]   例：bash deploy.sh v2027.02.01
set -euo pipefail

cd "$(dirname "$0")"
TAG="${1:-v$(date +%Y.%m.%d)}"

# 1) 生成并校验 index.xhtml（jsDelivr 只有 .xhtml 才按网页渲染）
python build_xhtml.py

# 2) 校验 site-data.js 可解析并打印当前版本
node -e '
const fs = require("fs");
const vm = require("vm");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync("site-data.js", "utf8"), ctx);
const d = ctx.window.SCTALE_WORKSHOP;
console.log("projects:", d.projects.length, "spacefighter:", d.projects.find(p => p.id === "spacefighter").release.version);
'

# 3) 提交并推送 main 与 tag（tag 决定 jsDelivr 缓存版本）
if [ -n "$(git status --porcelain)" ]; then
  git add -A
  git -c user.name=sctale -c user.email=18475722+sctale@users.noreply.github.com \
      commit -m "site: deploy $TAG"
fi
git push origin main
if git rev-parse "$TAG" >/dev/null 2>&1; then
  echo "tag $TAG already exists locally; use a new tag for a fresh CDN cache" >&2
  git push origin "$TAG"
else
  git tag "$TAG"
  git push origin "$TAG"
fi

# 4) 提示验收
echo "主入口: https://cdn.jsdelivr.net/gh/sctale/sctale-workshop@${TAG}/index.xhtml"
echo "备用:   https://fastly.jsdelivr.net/gh/sctale/sctale-workshop@${TAG}/index.xhtml"
echo "备用:   https://gcore.jsdelivr.net/gh/sctale/sctale-workshop@${TAG}/index.xhtml"
echo "备用:   https://testingcf.jsdelivr.net/gh/sctale/sctale-workshop@${TAG}/index.xhtml"
echo "海外备份: https://sctale.github.io/sctale-workshop/"
