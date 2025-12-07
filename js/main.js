// 主 JavaScript 文件

// 工具函数：生成唯一ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// 工具函数：格式化日期
function formatDate(date) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}年${month}月${day}日`;
}

// 工具函数：从URL获取参数（支持多个参数名）
function getUrlParameter(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
}

// 工具函数：获取活动ID（兼容 ?id=xxx 和 ?activityId=xxx）
function getActivityId() {
    const params = new URLSearchParams(window.location.search);
    return params.get('activityId') || params.get('id');
}

// 数据存储管理
const Storage = {
    // 保存活动
    saveActivity(activity) {
        const activities = this.getActivities();
        activities[activity.id] = activity;
        localStorage.setItem('activities', JSON.stringify(activities));
    },

    // 获取所有活动
    getActivities() {
        const data = localStorage.getItem('activities');
        return data ? JSON.parse(data) : {};
    },

    // 获取单个活动
    getActivity(id) {
        const activities = this.getActivities();
        return activities[id] || null;
    },

    // 保存证书
    saveCertificate(certificate) {
        const certificates = this.getCertificates();
        certificates.push(certificate);
        localStorage.setItem('certificates', JSON.stringify(certificates));
    },

    // 获取所有证书
    getCertificates() {
        const data = localStorage.getItem('certificates');
        return data ? JSON.parse(data) : [];
    },

    // 获取活动的所有证书
    getActivityCertificates(activityId) {
        const certificates = this.getCertificates();
        return certificates.filter(cert => cert.activityId === activityId);
    }
};

// 二维码生成（使用简单的在线服务）
function generateQRCode(text, size = 200) {
    return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}`;
}

// 复制到剪贴板
function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            alert('链接已复制到剪贴板！');
        }).catch(err => {
            fallbackCopyToClipboard(text);
        });
    } else {
        fallbackCopyToClipboard(text);
    }
}

// 备用复制方法
function fallbackCopyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    try {
        document.execCommand('copy');
        alert('链接已复制到剪贴板！');
    } catch (err) {
        alert('复制失败，请手动复制链接');
    }
    document.body.removeChild(textArea);
}

// 下载图片
function downloadImage(canvas, filename) {
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
}

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('认知症好朋友系统已加载');
});
