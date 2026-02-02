// Node.js Backend API for N1NJ4 Human Verification

const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'bindings.json');

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// 确保数据文件存在
async function ensureDataFile() {
    try {
        await fs.access(DATA_FILE);
    } catch {
        await fs.writeFile(DATA_FILE, JSON.stringify([], null, 2));
    }
}

// 读取绑定记录
async function readBindings() {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('读取数据失败:', error);
        return [];
    }
}

// 写入绑定记录
async function writeBindings(bindings) {
    try {
        await fs.writeFile(DATA_FILE, JSON.stringify(bindings, null, 2));
        return true;
    } catch (error) {
        console.error('写入数据失败:', error);
        return false;
    }
}

// API 路由

// 1. 绑定 Passkey
app.post('/api/bind', async (req, res) => {
    try {
        const { address, passkeyId, credentialId, publicKey, timestamp, txHash } = req.body;

        // 验证必需字段
        if (!address || !passkeyId || !credentialId) {
            return res.status(400).json({
                success: false,
                message: '缺少必需字段'
            });
        }

        // 读取现有记录
        const bindings = await readBindings();

        // 检查是否已绑定
        const existingBinding = bindings.find(b => 
            b.address.toLowerCase() === address.toLowerCase()
        );

        if (existingBinding) {
            return res.status(409).json({
                success: false,
                message: '该地址已绑定',
                data: existingBinding
            });
        }

        // 添加新记录
        const newBinding = {
            id: Date.now().toString(),
            address,
            passkeyId,
            credentialId,
            publicKey,
            timestamp: timestamp || Date.now(),
            txHash,
            createdAt: new Date().toISOString()
        };

        bindings.push(newBinding);

        // 保存
        const success = await writeBindings(bindings);

        if (success) {
            res.json({
                success: true,
                message: '绑定成功',
                data: newBinding
            });
        } else {
            res.status(500).json({
                success: false,
                message: '保存失败'
            });
        }
    } catch (error) {
        console.error('绑定失败:', error);
        res.status(500).json({
            success: false,
            message: '服务器错误'
        });
    }
});

// 2. 查询绑定记录（通过地址）
app.get('/api/binding/:address', async (req, res) => {
    try {
        const { address } = req.params;
        const bindings = await readBindings();

        const binding = bindings.find(b => 
            b.address.toLowerCase() === address.toLowerCase()
        );

        if (binding) {
            res.json({
                success: true,
                data: binding
            });
        } else {
            res.status(404).json({
                success: false,
                message: '未找到绑定记录'
            });
        }
    } catch (error) {
        console.error('查询失败:', error);
        res.status(500).json({
            success: false,
            message: '服务器错误'
        });
    }
});

// 3. 获取所有绑定记录
app.get('/api/bindings', async (req, res) => {
    try {
        const bindings = await readBindings();
        res.json({
            success: true,
            count: bindings.length,
            data: bindings
        });
    } catch (error) {
        console.error('获取记录失败:', error);
        res.status(500).json({
            success: false,
            message: '服务器错误'
        });
    }
});

// 4. 验证绑定（通过 Passkey ID）
app.post('/api/verify', async (req, res) => {
    try {
        const { passkeyId, address } = req.body;

        if (!passkeyId || !address) {
            return res.status(400).json({
                success: false,
                message: '缺少必需字段'
            });
        }

        const bindings = await readBindings();

        const binding = bindings.find(b => 
            b.passkeyId === passkeyId && 
            b.address.toLowerCase() === address.toLowerCase()
        );

        if (binding) {
            res.json({
                success: true,
                verified: true,
                message: '验证成功',
                data: binding
            });
        } else {
            res.json({
                success: true,
                verified: false,
                message: '验证失败'
            });
        }
    } catch (error) {
        console.error('验证失败:', error);
        res.status(500).json({
            success: false,
            message: '服务器错误'
        });
    }
});

// 5. 删除绑定记录（可选）
app.delete('/api/binding/:address', async (req, res) => {
    try {
        const { address } = req.params;
        const bindings = await readBindings();

        const filteredBindings = bindings.filter(b => 
            b.address.toLowerCase() !== address.toLowerCase()
        );

        if (filteredBindings.length < bindings.length) {
            await writeBindings(filteredBindings);
            res.json({
                success: true,
                message: '删除成功'
            });
        } else {
            res.status(404).json({
                success: false,
                message: '未找到绑定记录'
            });
        }
    } catch (error) {
        console.error('删除失败:', error);
        res.status(500).json({
            success: false,
            message: '服务器错误'
        });
    }
});

// 健康检查
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'API 运行正常',
        timestamp: new Date().toISOString()
    });
});

// 启动服务器
async function startServer() {
    await ensureDataFile();
    
    app.listen(PORT, () => {
        console.log(`
╔════════════════════════════════════════════╗
║   N1NJ4 Human Verification API Server     ║
╚════════════════════════════════════════════╝

🚀 服务器运行在: http://localhost:${PORT}
📁 数据文件: ${DATA_FILE}

API 端点:
  POST   /api/bind              - 绑定 Passkey
  GET    /api/binding/:address  - 查询绑定记录
  GET    /api/bindings          - 获取所有记录
  POST   /api/verify            - 验证绑定
  DELETE /api/binding/:address  - 删除绑定记录
  GET    /api/health            - 健康检查

前端访问: http://localhost:${PORT}/index.html
        `);
    });
}

startServer().catch(console.error);
