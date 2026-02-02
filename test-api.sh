#!/bin/bash

# API 测试脚本

echo "================================"
echo "N1NJ4 Human Verification API 测试"
echo "================================"
echo ""

API_URL="http://localhost:3000/api"

# 颜色定义
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 1. 健康检查
echo -e "${BLUE}1. 测试健康检查...${NC}"
curl -s "${API_URL}/health" | json_pp
echo ""
echo ""

# 2. 获取所有绑定记录
echo -e "${BLUE}2. 获取所有绑定记录...${NC}"
curl -s "${API_URL}/bindings" | json_pp
echo ""
echo ""

# 3. 创建测试绑定
echo -e "${BLUE}3. 创建测试绑定...${NC}"
curl -s -X POST "${API_URL}/bind" \
  -H "Content-Type: application/json" \
  -d '{
    "address": "0x1234567890abcdef1234567890abcdef12345678",
    "passkeyId": "test-passkey-id-12345",
    "credentialId": "dGVzdC1jcmVkZW50aWFsLWlk",
    "publicKey": "test-public-key",
    "timestamp": '$(date +%s000)',
    "txHash": "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890"
  }' | json_pp
echo ""
echo ""

# 4. 查询特定地址
echo -e "${BLUE}4. 查询特定地址的绑定...${NC}"
curl -s "${API_URL}/binding/0x1234567890abcdef1234567890abcdef12345678" | json_pp
echo ""
echo ""

# 5. 验证绑定
echo -e "${BLUE}5. 验证 Passkey 绑定...${NC}"
curl -s -X POST "${API_URL}/verify" \
  -H "Content-Type: application/json" \
  -d '{
    "address": "0x1234567890abcdef1234567890abcdef12345678",
    "passkeyId": "test-passkey-id-12345"
  }' | json_pp
echo ""
echo ""

# 6. 再次获取所有记录（查看新增）
echo -e "${BLUE}6. 再次获取所有绑定记录...${NC}"
curl -s "${API_URL}/bindings" | json_pp
echo ""
echo ""

# 7. 删除测试绑定（可选）
echo -e "${YELLOW}是否删除测试记录？(y/n)${NC}"
read -r response
if [[ "$response" == "y" ]]; then
    echo -e "${BLUE}7. 删除测试绑定...${NC}"
    curl -s -X DELETE "${API_URL}/binding/0x1234567890abcdef1234567890abcdef12345678" | json_pp
    echo ""
else
    echo -e "${GREEN}保留测试记录${NC}"
fi

echo ""
echo -e "${GREEN}================================${NC}"
echo -e "${GREEN}测试完成！${NC}"
echo -e "${GREEN}================================${NC}"
