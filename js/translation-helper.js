// 英文到中文翻译辅助模块（使用Google Translate）
class TranslationHelper {
    constructor() {
        // 缓存已翻译的结果
        this.translationCache = {};
    }

    // 使用Google Translate API获取中文翻译
    async getChineseTranslation(englishText) {
        // 处理可能包含分号的情况，取第一个
        const mainText = englishText.split(';')[0].trim();
        
        // 检查缓存
        if (this.translationCache[mainText]) {
            return this.translationCache[mainText];
        }
        
        try {
            // 使用Google Translate的免费API（通过网页版）
            const response = await fetch(
                `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=zh-CN&dt=t&q=${encodeURIComponent(mainText)}`
            );
            
            if (response.ok) {
                const data = await response.json();
                if (data && data[0] && data[0][0] && data[0][0][0]) {
                    const chinese = data[0][0][0];
                    // 缓存结果
                    this.translationCache[mainText] = chinese;
                    return chinese;
                }
            }
        } catch (error) {
            console.warn('Google Translate API失败，使用备用方案:', error);
        }
        
        // 如果API失败，返回null（显示时只显示英文）
        return null;
    }

    // 格式化显示：英文 (中文)
    async formatDisplay(englishText) {
        const chinese = await this.getChineseTranslation(englishText);
        if (chinese) {
            return `${englishText} (${chinese})`;
        }
        return englishText;
    }
    
    // 批量获取翻译（用于优化性能）
    async batchTranslate(texts) {
        const results = {};
        const promises = [];
        
        // 并行获取所有翻译
        for (const text of texts) {
            const mainText = text.split(';')[0].trim();
            if (this.translationCache[mainText]) {
                // 如果已缓存，直接使用
                results[mainText] = this.translationCache[mainText];
            } else {
                // 否则异步获取
                promises.push(
                    this.getChineseTranslation(text).then(chinese => {
                        results[mainText] = chinese;
                    })
                );
            }
        }
        
        // 等待所有翻译完成
        await Promise.all(promises);
        
        return results;
    }
}

// 创建全局实例
const translationHelper = new TranslationHelper();
