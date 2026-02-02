#!/bin/bash

# N1NJ4 Human Verification - 启动脚本

clear

echo "╔════════════════════════════════════════════╗"
echo "║   N1NJ4 Human Verification                ║"
echo "║   启动脚本                                 ║"
echo "╚════════════════════════════════════════════╝"
echo ""

# 检查 Node.js
if ! command -v node &> /dev/null
then
    echo "❌ 错误: 未找到 Node.js"
    echo "请先安装 Node.js: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js 版本: $(node --version)"
echo ""

# 检查端口 3000 是否被占用
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️  警告: 端口 3000 已被占用"
    echo ""
    echo "是否终止占用端口的进程？(y/n)"
    read -r response
    if [[ "$response" == "y" ]]; then
        lsof -ti:3000 | xargs kill -9
        echo "✅ 已终止占用进程"
        sleep 1
    else
        echo "❌ 请手动释放端口 3000 后重试"
        exit 1
    fi
fi

echo ""
echo "🚀 正在启动服务器..."
echo ""

# 启动服务器
node simple-server.js
