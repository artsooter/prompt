class PromptDisplay {
    constructor() {
        this.prompts = [];
        this.init();
    }

    async init() {
        await this.loadPromptsIndex();
        this.renderPrompts();
    }

    async loadPromptsIndex() {
        try {
            const response = await fetch('prompts/index.json');
            if (!response.ok) {
                throw new Error('Failed to load prompts index');
            }

            const promptsIndex = await response.json();

            this.prompts = promptsIndex.map(item => ({
                filename: item.filename,
                title: this.getDisplayTitle(item.filename),
                lastModified: this.formatDate(item.lastModified)
            }));

            console.log('Loaded prompts:', this.prompts);
        } catch (error) {
            console.error('Error loading prompts index:', error);
            // 显示友好的错误消息
            this.prompts = [];
        }
    }

    getDisplayTitle(filename) {
        // 从文件名生成显示标题
        return filename
            .replace('.md', '')           // 移除 .md 扩展名
            .replace(/-/g, ' ')           // 将连字符替换为空格
            .replace(/_/g, ' ')           // 将下划线替换为空格
            .trim();
    }

    formatDate(isoString) {
        try {
            const date = new Date(isoString);
            return date.toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit'
            });
        } catch (error) {
            console.warn('Invalid date format:', isoString);
            return '未知日期';
        }
    }

    renderPrompts() {
        const container = document.getElementById('prompts-container');

        if (this.prompts.length === 0) {
            container.innerHTML = '<div class="empty-state">暂无 Prompt 或加载失败</div>';
            return;
        }

        container.innerHTML = this.prompts.map(prompt => `
            <div class="prompt-card" onclick="window.location.href='detail.html?prompt=${encodeURIComponent(prompt.filename)}'">
                <h3>${this.escapeHtml(prompt.title)}</h3>
                <div class="prompt-card-meta">
                    <span class="prompt-date">${prompt.lastModified}</span>
                </div>
            </div>
        `).join('');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    new PromptDisplay();
});