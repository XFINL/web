const translations = {
    'zh-Hant': {
        nav: {
            home: '首頁',
            services: '服務',
            about: '關於',
            contact: '聯絡'
        },
        hero: {
            title: 'LunarByte',
            subtitle: '紀月科技有限公司 - 引領數位創新的科技先鋒',
            cta1: '探索服務',
            cta2: '立即聯絡'
        },
        services: {
            title: '我們的服務',
            cards: [
                { title: '軟體開發', description: '提供專業的自訂軟體解決方案，涵蓋 Web、行動應用和企業系統開發。' },
                { title: 'AI 人工智慧', description: '運用先進的人工智能技術，為企業打造智慧化解決方案。' },
                { title: '雲端架構', description: '提供高效、安全的雲端基礎架構服務，支援業務擴展。' },
                { title: '數據分析', description: '深入挖掘數據價值，協助企業做出數據驅動的決策。' },
                { title: 'UI/UX 設計', description: '以使用者體驗為核心，打造直觀且精美的介面設計。' },
                { title: '技術諮詢', description: '提供專業的技術顧問服務，協助企業數位轉型。' }
            ]
        },
        portfolio: {
            title: '專案案例',
            cards: [
                { title: '智能客服系統', category: 'AI / 機器學習' },
                { title: '企業資源管理平台', category: '企業軟體' },
                { title: '電子商務解決方案', category: 'Web 開發' },
                { title: '物聯網監控系統', category: 'IoT / 嵌入式' },
                { title: '大數據分析平台', category: '數據工程' },
                { title: '移動支付應用', category: '行動應用' }
            ]
        },
        contact: {
            title: '聯絡我們',
            name: '姓名',
            email: '電子郵件',
            message: '訊息',
            submit: '提交'
        },
        footer: {
            copyright: '© 2024 LunarByte 紀月科技有限公司。保留所有權利。'
        },
        language: {
            title: '選擇語言',
            zh: '繁體中文',
            en: 'English',
            ja: '日本語'
        },
        success: {
            title: '提交成功！',
            message: '感謝您的留言，我們會盡快與您聯繫。'
        }
    },
    'en': {
        nav: {
            home: 'Home',
            services: 'Services',
            about: 'About',
            contact: 'Contact'
        },
        hero: {
            title: 'LunarByte',
            subtitle: 'Leading Digital Innovation - Technology Pioneers',
            cta1: 'Explore Services',
            cta2: 'Contact Us'
        },
        services: {
            title: 'Our Services',
            cards: [
                { title: 'Software Development', description: 'Professional custom software solutions covering Web, mobile apps, and enterprise systems.' },
                { title: 'AI & Machine Learning', description: 'Leverage advanced AI technologies to build intelligent solutions for businesses.' },
                { title: 'Cloud Infrastructure', description: 'High-performance, secure cloud infrastructure services to support business growth.' },
                { title: 'Data Analytics', description: 'Unlock data value and enable data-driven decision making for enterprises.' },
                { title: 'UI/UX Design', description: 'User-centric design creating intuitive and beautiful interfaces.' },
                { title: 'Technical Consulting', description: 'Professional technical advisory services for digital transformation.' }
            ]
        },
        portfolio: {
            title: 'Portfolio',
            cards: [
                { title: 'AI Customer Service', category: 'AI / Machine Learning' },
                { title: 'Enterprise Resource Platform', category: 'Enterprise Software' },
                { title: 'E-commerce Solution', category: 'Web Development' },
                { title: 'IoT Monitoring System', category: 'IoT / Embedded' },
                { title: 'Big Data Analytics Platform', category: 'Data Engineering' },
                { title: 'Mobile Payment App', category: 'Mobile App' }
            ]
        },
        contact: {
            title: 'Contact Us',
            name: 'Name',
            email: 'Email',
            message: 'Message',
            submit: 'Submit'
        },
        footer: {
            copyright: '© 2024 LunarByte. All rights reserved.'
        },
        language: {
            title: 'Select Language',
            zh: '繁體中文',
            en: 'English',
            ja: '日本語'
        },
        success: {
            title: 'Submitted Successfully!',
            message: 'Thank you for your message. We will contact you shortly.'
        }
    },
    'ja': {
        nav: {
            home: 'ホーム',
            services: 'サービス',
            about: '会社案内',
            contact: 'お問い合わせ'
        },
        hero: {
            title: 'LunarByte',
            subtitle: 'デジタルイノベーションをリードするテクノロジーパイオニア',
            cta1: 'サービスを探索',
            cta2: 'お問い合わせ'
        },
        services: {
            title: '私たちのサービス',
            cards: [
                { title: 'ソフトウェア開発', description: 'Web、モバイルアプリ、企業システムのカスタムソフトウェアソリューションを提供します。' },
                { title: 'AI・機械学習', description: '先進的なAIテクノロジーを活用し、ビジネスのためのインテリジェントソリューションを構築します。' },
                { title: 'クラウドインフラ', description: '高性能で安全なクラウドインフラストラクチャサービスを提供し、ビジネスの成長を支援します。' },
                { title: 'データ分析', description: 'データの価値を最大限に引き出し、データ駆動型の意思決定を支援します。' },
                { title: 'UI/UXデザイン', description: 'ユーザー体験を中心に、直感的で美しいインターフェースを設計します。' },
                { title: '技術コンサルティング', description: 'プロフェッショナルな技術アドバイザリーサービスを提供し、デジタルトランスフォーメーションを支援します。' }
            ]
        },
        portfolio: {
            title: '実績',
            cards: [
                { title: 'AIカスタマーサービス', category: 'AI / 機械学習' },
                { title: 'エンタープライズリソースプラットフォーム', category: '企業ソフトウェア' },
                { title: 'ECソリューション', category: 'Web開発' },
                { title: 'IoT監視システム', category: 'IoT / 組み込み' },
                { title: 'ビッグデータ分析プラットフォーム', category: 'データエンジニアリング' },
                { title: 'モバイル決済アプリ', category: 'モバイルアプリ' }
            ]
        },
        contact: {
            title: 'お問い合わせ',
            name: '名前',
            email: 'メールアドレス',
            message: 'メッセージ',
            submit: '送信'
        },
        footer: {
            copyright: '© 2024 LunarByte. All rights reserved.'
        },
        language: {
            title: '言語を選択',
            zh: '繁體中文',
            en: 'English',
            ja: '日本語'
        },
        success: {
            title: '送信完了！',
            message: 'お問い合わせありがとうございます。すぐに連絡します。'
        }
    }
};

let currentLang = 'zh-Hant';

function loadLang(key) {
    const lang = translations[key];
    if (!lang) return;

    document.querySelectorAll('[data-lang]').forEach(el => {
        const parts = el.getAttribute('data-lang').split('.');
        let value = lang;
        for (const part of parts) {
            value = value?.[part];
        }
        if (value) {
            el.textContent = value;
        }
    });

    document.querySelectorAll('[data-lang-placeholder]').forEach(el => {
        const parts = el.getAttribute('data-lang-placeholder').split('.');
        let value = lang;
        for (const part of parts) {
            value = value?.[part];
        }
        if (value) {
            el.placeholder = value;
        }
    });

    document.querySelectorAll('.lang-item').forEach(item => {
        item.classList.toggle('active', item.dataset.lang === key);
    });

    document.querySelector('.current-lang').textContent = lang.language[key] || key;
    currentLang = key;
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function initEventListeners() {
    document.addEventListener('DOMContentLoaded', () => {
        loadLang(currentLang);
        updateNavScroll();
    });

    window.addEventListener('scroll', updateNavScroll);

    document.querySelector('.lang-btn').addEventListener('click', () => {
        openModal('lang-modal');
    });

    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });

    document.querySelectorAll('.lang-item').forEach(item => {
        item.addEventListener('click', () => {
            const lang = item.dataset.lang;
            loadLang(lang);
            closeModal('lang-modal');
        });
    });

    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        openModal('success-modal');
        document.getElementById('contact-form').reset();
        setTimeout(() => {
            closeModal('success-modal');
        }, 3000);
    });
}

function updateNavScroll() {
    const nav = document.querySelector('.nav-container');
    if (nav) {
        nav.classList.toggle('scrolled', window.scrollY > 50);
    }
}

initEventListeners();