# -*- coding: utf-8 -*-
"""从 index.html 生成 index.xhtml 与 live.xhtml（XHTML 版）。

为什么需要：jsDelivr 对 .html 强制 text/plain（浏览器只显示源码），
而 .xhtml 按 application/xhtml+xml 正常渲染；把站点放到 jsDelivr 上，
国内访问更稳定，且所有相对资源（CSS/JS/图片）都走同一 CDN。
GitHub Pages 仍使用原 index.html。
"""
import io
import os
import re
import sys
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "index.html")
OUTS = [os.path.join(ROOT, "index.xhtml"), os.path.join(ROOT, "live.xhtml")]


def main():
    html = io.open(SRC, encoding="utf-8").read()
    # 去掉 HTML 注释（XML 合法，但保留也没问题；这里原样保留）
    body = re.sub(r"^<!doctype html>\s*", "", html, flags=re.I)
    if "<html " in body and "xmlns=" not in body.split("<html ", 1)[1].split(">", 1)[0]:
        body = body.replace('<html lang="zh-CN">',
                            '<html xmlns="http://www.w3.org/1999/xhtml" lang="zh-CN">', 1)
    # 兜底：裸 & 转义（已经是实体的不重复转义）
    body = re.sub(r"&(?!(?:[a-zA-Z][a-zA-Z0-9]*|#\d+|#x[0-9a-fA-F]+);)", "&amp;", body)
    out = '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE html>\n' + body
    # XML 合法性校验（任何未闭合标签/裸 & 都会在这里报错）
    ET.fromstring(out.encode("utf-8"))
    for out_path in OUTS:
        io.open(out_path, "w", encoding="utf-8", newline="\n").write(out)
        print("wrote", out_path, len(out.encode("utf-8")), "bytes, XML well-formed")


if __name__ == "__main__":
    try:
        main()
    except ET.ParseError as e:
        print("XHTML 校验失败:", e)
        sys.exit(1)
