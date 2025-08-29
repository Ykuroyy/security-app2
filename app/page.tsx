'use client'

import { useState } from 'react'
import { securityContent } from '../data/securityContent'
import Quiz from '../components/Quiz'

type TabType = 'networkThreats' | 'authentication' | 'virus' | 'networkSecurity' | 'cryptography' | 'quiz'

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('networkThreats')

  const renderContent = () => {
    if (activeTab === 'quiz') {
      return (
        <div className="content-section">
          <h2>確認テスト</h2>
          <p style={{ marginBottom: '2rem' }}>
            これまで学習した内容の理解度を確認しましょう。全20問のテストです。
          </p>
          <Quiz />
        </div>
      )
    }

    const content = securityContent[activeTab]
    if (!content) return null

    return (
      <div className="content-section">
        <h2>{content.title}</h2>
        {content.sections.map((section, sectionIndex) => (
          <div key={sectionIndex} style={{ marginBottom: '3rem' }}>
            <h3>{section.heading}</h3>
            <p>{section.content}</p>
            
            {section.points && (
              <div style={{ marginTop: '1rem' }}>
                {section.points.map((point, pointIndex) => (
                  <div key={pointIndex} className="term-card">
                    <h4>{point.term}</h4>
                    <p>{point.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        
        <div className="highlight-box" style={{ marginTop: '3rem' }}>
          <h4>このセクションのポイント</h4>
          <p>基本情報技術者試験では、これらの概念の理解と実際の適用場面を問う問題が出題されます。
          用語の定義だけでなく、それぞれの技術がどのような場面で使われるかを理解することが重要です。</p>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'networkThreats' as TabType, label: 'ネットワークの脅威' },
    { id: 'authentication' as TabType, label: 'ユーザ認証' },
    { id: 'virus' as TabType, label: 'ウィルス対策' },
    { id: 'networkSecurity' as TabType, label: 'ネットワークセキュリティ' },
    { id: 'cryptography' as TabType, label: '暗号化技術' },
    { id: 'quiz' as TabType, label: '確認テスト' }
  ]

  return (
    <div className="container">
      <header className="header">
        <h1>基本情報技術者試験 セキュリティ学習アプリ</h1>
        <p>情報セキュリティの基礎から応用まで、体系的に学習できます</p>
      </header>

      <nav className="nav-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="content-area">
        {renderContent()}
      </main>
    </div>
  )
}