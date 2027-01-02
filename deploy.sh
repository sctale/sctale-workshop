#!/usr/bin/env bash
# 发布 sctale-workshop 到 GitHub（固定 jsDelivr @main 入口 + 自动 purge；tag 作为不可变快照）
# 用法：bash deploy.sh [tag]   例：bash deploy.sh v2027.02.01
set -euo pipefail

cd "$(dirname "$0")"

# 0) 选定 tag（必须唯一；不传时按当天日期自动选 vYYYY.MM.DD[-N]）
if [ -n "${1:-}" ]; then
  TAG="$1"
  if git rev-parse -q --verify "refs/tags/$TAG" >/dev/null; then
    echo "tag $TAG 已存在，请换一个新 tag（tag 是不可变快照）" >&2
    exit 1
  fi
else
  BASE="v$(date +%Y.%m.%d)"
  TAG="$BASE"
  n=2
  while git rev-parse -q --verify "refs/tags/$TAG" >/dev/null; do
    TAG="${BASE}-${n}"
    n=$((n + 1))
  done
fi

BEFORE="$(git rev-parse HEAD)"

# 1) 生成并校验 index.xhtml / live.xhtml（jsDelivr 只有 .xhtml 才按网页渲染）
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

# 3) 提交并推送 main
if [ -n "$(git status --porcelain)" ]; then
  git add -A
  git -c user.name=sctale -c user.email=18475722+sctale@users.noreply.github.com \
      commit -m "site: deploy $TAG"
fi
AFTER="$(git rev-parse HEAD)"
git push origin main

# 4) 打 tag 并推送（不可变快照；失败不阻塞固定入口刷新）
if git tag "$TAG" && git push origin "$TAG"; then
  echo "快照 tag: $TAG"
else
  echo "警告: tag $TAG 推送失败，请手动检查；固定 @main 入口仍会继续刷新" >&2
fi

# 5) 清理 jsDelivr @main 缓存（固定入口立即生效）
# 只逐项 purge 入口与变更站点文件；整包 /@main/ purge 很容易被 jsDelivr 限流（throttled=true）
PURGED=$'\n'
purge_file() {
  local rel="$1"
  case "$PURGED" in *$'\n'"$rel"$'\n'*) return 0 ;; esac
  PURGED="${PURGED}${rel}"$'\n'
  local url="https://purge.jsdelivr.net/gh/sctale/sctale-workshop@main/${rel}"
  local body
  if body="$(curl -fsS -m 25 "$url" 2>/dev/null)" && printf '%s' "$body" | grep -q '"throttled": *false'; then
    echo "purged: /gh/sctale/sctale-workshop@main/${rel}"
  else
    echo "purge 未确认（可能被限流，稍后对单文件重试）: $url" >&2
  fi
}

purge_file "live.xhtml"
purge_file "index.xhtml"
purge_file "site-data.js"
purge_file "app.js"
purge_file "styles.css"

# 本次改动涉及的站点文件逐项 purge（specs/README/deploy.sh/build_xhtml.py 等非站点文件跳过）
if [ "$BEFORE" != "$AFTER" ]; then
  while IFS= read -r f; do
    [ -n "$f" ] || continue
    case "$f" in
      specs/*|README*|deploy.sh|build_xhtml.py|site-data.js.bak*|.git*) continue ;;
    esac
    purge_file "$f"
  done < <(git diff --name-only "$BEFORE" "$AFTER")
fi

# 6) 等待固定入口可用并打印链接
sleep 2
FIXED_URL="https://cdn.jsdelivr.net/gh/sctale/sctale-workshop@main/live.xhtml"
echo "固定入口检查: $(curl -s -o /dev/null -w '%{http_code} %{content_type}' "$FIXED_URL" || true)"
echo "固定入口: https://cdn.jsdelivr.net/gh/sctale/sctale-workshop@main/live.xhtml"
echo "备用:   https://fastly.jsdelivr.net/gh/sctale/sctale-workshop@main/live.xhtml"
echo "备用:   https://testingcf.jsdelivr.net/gh/sctale/sctale-workshop@main/live.xhtml"
echo "海外备份（固定）: https://sctale.github.io/sctale-workshop/"
echo "快照归档: https://cdn.jsdelivr.net/gh/sctale/sctale-workshop@${TAG}/live.xhtml"
echo "兼容旧名: https://cdn.jsdelivr.net/gh/sctale/sctale-workshop@main/index.xhtml（部分节点可能滞后，不再推荐）"
echo '若浏览器仍显示旧版，请强制刷新（Ctrl+F5）；验收: python "C:/Users/HAOHAO/.agents/skills/sctale-workshop-publish/scripts/verify.py"'
