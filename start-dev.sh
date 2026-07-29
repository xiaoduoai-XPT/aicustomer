#!/bin/bash
# ===========================================
# 晓多AI 智能客服系统 - 开发环境启动脚本
# ===========================================

set -e

echo "🚀 晓多AI 开发环境启动"
echo "======================================"

# 启动开发环境
docker-compose -f docker-compose.dev.yml up -d

echo ""
echo "⏳ 等待服务启动..."
sleep 5

echo ""
echo "📊 服务状态:"
docker-compose -f docker-compose.dev.yml ps

echo ""
echo "🎉 开发环境已启动！"
echo ""
echo "📍 访问地址:"
echo "   前端: http://localhost:3000"
echo "   后端: http://localhost:8000"
echo "   API文档: http://localhost:8000/docs"
echo ""
echo "🔧 常用命令:"
echo "   查看日志: docker-compose -f docker-compose.dev.yml logs -f"
echo "   停止服务: docker-compose -f docker-compose.dev.yml down"
