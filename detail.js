class PromptDetail {
    constructor() {
        this.promptContent = '';
        this.init();
    }

    async init() {
        const urlParams = new URLSearchParams(window.location.search);
        const promptFile = urlParams.get('prompt');

        if (!promptFile) {
            this.showError('未指定 Prompt 文件');
            return;
        }

        await this.loadPrompt(promptFile);
        this.setupCopyButton();
    }

    async loadPrompt(filename) {
        try {
            const response = await fetch(`prompts/${filename}`);
            if (!response.ok) {
                throw new Error(`Failed to load ${filename}`);
            }

            const markdown = await response.text();
            this.promptContent = markdown;
            this.renderMarkdown(markdown);
            this.updateTitle(markdown);
        } catch (error) {
            console.error('Error loading prompt:', error);
            this.showError(`加载 Prompt 失败: ${error.message}`);
        }
    }

    renderMarkdown(markdown) {
        const container = document.getElementById('prompt-content');

        // 直接显示原始 markdown 文本，方便复制
        container.innerHTML = `<pre class="markdown-content">${this.escapeHtml(markdown)}</pre>`;
    }

    updateTitle(markdown) {
        const title = this.extractTitleFromMarkdown(markdown);
        if (title) {
            document.title = `${title} - Prompt 详情`;
        }
    }

    extractTitleFromMarkdown(content) {
        const lines = content.split('\n');
        for (let line of lines) {
            line = line.trim();
            if (line.startsWith('# ')) {
                return line.substring(2).trim();
            }
        }
        return null;
    }

    showError(message) {
        const container = document.getElementById('prompt-content');
        container.innerHTML = `
            <div class="error-message">
                <h2>错误</h2>
                <p>${this.escapeHtml(message)}</p>
                <a href="index.html">返回首页</a>
            </div>
        `;
    }

    setupCopyButton() {
        const copyButton = document.getElementById('copy-btn');
        if (!copyButton) return;

        copyButton.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(this.promptContent);

                // 显示复制成功状态
                copyButton.classList.add('copied');
                copyButton.textContent = '已复制';

                // 2秒后恢复原状
                setTimeout(() => {
                    copyButton.classList.remove('copied');
                    copyButton.textContent = '复制';
                }, 2000);

            } catch (error) {
                console.error('复制失败:', error);

                // 降级方案：选择文本
                this.fallbackCopy();
            }
        });
    }

    fallbackCopy() {
        const contentElement = document.querySelector('.markdown-content');
        if (!contentElement) return;

        // 创建一个临时的文本区域
        const textArea = document.createElement('textarea');
        textArea.value = this.promptContent;
        document.body.appendChild(textArea);
        textArea.select();

        try {
            document.execCommand('copy');
            // 显示复制成功（简化版）
            const copyButton = document.getElementById('copy-btn');
            copyButton.classList.add('copied');
            copyButton.textContent = '已复制';
            setTimeout(() => {
                copyButton.classList.remove('copied');
                copyButton.textContent = '复制';
            }, 2000);
        } catch (error) {
            console.error('降级复制也失败了:', error);
        }

        document.body.removeChild(textArea);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    new PromptDetail();
});