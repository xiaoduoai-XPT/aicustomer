#!/bin/bash
# ===========================================
# 晓多AI 智能客服系统 - 一键部署脚本
# ===========================================

set -e

echo "🚀 晓多AI 智能客服系统部署脚本"
echo "======================================"

# 检查 Docker 是否安装
check_docker() {
    if ! command -v docker &> /dev/null; then
        echo "❌ Docker 未安装，请先安装 Docker"
        exit 1
    fi
    if ! command -v docker-compose &> /dev/null; then
        echo "❌ Docker Compose 未安装，请先安装 Docker Compose"
        exit 1
    fi
    echo "✅ Docker 和 Docker Compose 已安装"
}

# 检查端口占用
check_ports() {
    echo ""
    echo "📋 检查端口占用..."
    PORTS=(3000 8000 6379 5432 19530 9090 3001 16686)
    for port in "${PORTS[@]}"; do
        if lsof -i:$port &> /dev/null; then
            echo "⚠️  端口 $port 已被占用"
        else
            echo "✅ 端口 $port 可用"
        fi
    done
}

# 拉取最新代码
pull_code() {
    echo ""
    echo "📥 拉取最新代码..."
    if command -v git &> /dev/null; then
        git pull origin main 2>/dev/null || echo "⚠️  不是 Git 仓库或无远程仓库"
    else
        echo "⚠️  Git 未安装，跳过代码拉取"
    fi
}

# 构建并启动服务
deploy() {
    echo ""
    echo "🔨 构建并启动服务..."
    docker-compose up -d --build
    
    echo ""
    echo "⏳ 等待服务启动..."
    sleep 10
    
    # 检查服务状态
    echo ""
    echo "📊 服务状态:"
    docker-compose ps
}

# 显示访问信息
show_info() {
    echo ""
    echo "======================================"
    echo "🎉 部署完成！"
    echo "======================================"
    echo ""
    echo "📍 访问地址:"
    echo "   前端界面: http://localhost:3000"
    echo "   后端API:  http://localhost:8000"
    echo "   API文档:  http://localhost:8000/docs"
    echo ""
    echo "📊 监控服务:"
    echo "   Prometheus: http://localhost:9090"
    echo "   Grafana:    http://localhost:3001"
    echo "   Jaeger:     http://localhost:16686"
    echo ""
    echo "🔧 常用命令:"
    echo "   查看日志: docker-compose logs -f"
    echo "   停止服务: docker-compose down"
    echo "   重启服务: docker-compose restart"
    echo ""
}

# 主流程
main() {
    check_docker
    check_ports
    pull_code
    deploy
    show_info
}

main "$@"
