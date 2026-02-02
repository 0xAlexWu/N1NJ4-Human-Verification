// 简化版后端服务器 - 不需要外部依赖

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'bindings.json');

// MIME 类型映射
const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml'
};

// 确保数据文件存在
function ensureDataFile() {
    try {
        fs.accessSync(DATA_FILE);
    } catch {
        fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
    }
}

// 读取绑定记录
function readBindings() {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('读取数据失败:', error);
        return [];
    }
}

// 写入绑定记录
function writeBindings(bindings) {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(bindings, null, 2));
        return true;
    } catch (error) {
        console.error('写入数据失败:', error);
        return false;
    }
}

// 发送 JSON 响应
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end(JSON.stringify(data));
}

// 处理静态文件
function serveStatic(req, res) {
    let filePath = '.' + req.url;
    if (filePath === './') {
        filePath = './index.html';
    }

    const extname = String(path.extname(filePath)).toLowerCase();
    const contentType = mimeTypes[extname] || 'application/octet-stream';

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404);
                res.end('File not found');
            } else {
                res.writeHead(500);
                res.end('Server error: ' + error.code);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
}

// 解析请求体
function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (e) {
                reject(e);
            }
        });
    });
}

// 创建服务器
const server = http.createServer(async (req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const method = req.method;

    // 处理 OPTIONS 请求（CORS 预检）
    if (method === 'OPTIONS') {
        res.writeHead(200, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type'
        });
        res.end();
        return;
    }

    // API 路由
    if (pathname.startsWith('/api/')) {
        try {
            // 健康检查
            if (pathname === '/api/health' && method === 'GET') {
                sendJSON(res, 200, {
                    success: true,
                    message: 'API 运行正常',
                    timestamp: new Date().toISOString()
                });
                return;
            }

            // 绑定 Passkey
            if (pathname === '/api/bind' && method === 'POST') {
                const body = await parseBody(req);
                const { address, passkeyId, credentialId, publicKey, timestamp, txHash } = body;

                if (!address || !passkeyId || !credentialId) {
                    sendJSON(res, 400, {
                        success: false,
                        message: '缺少必需字段'
                    });
                    return;
                }

                const bindings = readBindings();
                const existingBinding = bindings.find(b => 
                    b.address.toLowerCase() === address.toLowerCase()
                );

                if (existingBinding) {
                    sendJSON(res, 409, {
                        success: false,
                        message: '该地址已绑定',
                        data: existingBinding
                    });
                    return;
                }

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

                if (writeBindings(bindings)) {
                    sendJSON(res, 200, {
                        success: true,
                        message: '绑定成功',
                        data: newBinding
                    });
                } else {
                    sendJSON(res, 500, {
                        success: false,
                        message: '保存失败'
                    });
                }
                return;
            }

            // 查询绑定记录
            if (pathname.match(/^\/api\/binding\/.+/) && method === 'GET') {
                const address = pathname.split('/').pop();
                const bindings = readBindings();
                const binding = bindings.find(b => 
                    b.address.toLowerCase() === address.toLowerCase()
                );

                if (binding) {
                    sendJSON(res, 200, {
                        success: true,
                        data: binding
                    });
                } else {
                    sendJSON(res, 404, {
                        success: false,
                        message: '未找到绑定记录'
                    });
                }
                return;
            }

            // 获取所有绑定记录
            if (pathname === '/api/bindings' && method === 'GET') {
                const bindings = readBindings();
                sendJSON(res, 200, {
                    success: true,
                    count: bindings.length,
                    data: bindings
                });
                return;
            }

            // 验证绑定
            if (pathname === '/api/verify' && method === 'POST') {
                const body = await parseBody(req);
                const { passkeyId, address } = body;

                if (!passkeyId || !address) {
                    sendJSON(res, 400, {
                        success: false,
                        message: '缺少必需字段'
                    });
                    return;
                }

                const bindings = readBindings();
                const binding = bindings.find(b => 
                    b.passkeyId === passkeyId && 
                    b.address.toLowerCase() === address.toLowerCase()
                );

                sendJSON(res, 200, {
                    success: true,
                    verified: !!binding,
                    message: binding ? '验证成功' : '验证失败',
                    data: binding || null
                });
                return;
            }

            // 删除绑定记录
            if (pathname.match(/^\/api\/binding\/.+/) && method === 'DELETE') {
                const address = pathname.split('/').pop();
                const bindings = readBindings();
                const filteredBindings = bindings.filter(b => 
                    b.address.toLowerCase() !== address.toLowerCase()
                );

                if (filteredBindings.length < bindings.length) {
                    writeBindings(filteredBindings);
                    sendJSON(res, 200, {
                        success: true,
                        message: '删除成功'
                    });
                } else {
                    sendJSON(res, 404, {
                        success: false,
                        message: '未找到绑定记录'
                    });
                }
                return;
            }

            // 404
            sendJSON(res, 404, {
                success: false,
                message: 'API 端点不存在'
            });
        } catch (error) {
            console.error('API 错误:', error);
            sendJSON(res, 500, {
                success: false,
                message: '服务器错误'
            });
        }
    } else {
        // 静态文件服务
        serveStatic(req, res);
    }
});

// 启动服务器
ensureDataFile();
server.listen(PORT, () => {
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

按 Ctrl+C 停止服务器
    `);
});
