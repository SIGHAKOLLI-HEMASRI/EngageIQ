
import { useState } from 'react'
import './App.css'

// Format Hindsight responses for readable display
function formatResponse(content) {
  if (!content) return null

  // Remove escape characters before Markdown symbols
  const cleaned = String(content).replace(/\\([#*_\-])/g, '$1')

  function formatInline(text) {
    return text.split(/(\*\*.*?\*\*)/g).map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>
      }
      return part
    })
  }

  return cleaned.split('\n').map((line, i) => {
    const trimmed = line.trim()

    if (!trimmed) return null

    // Support Markdown headings from one to six levels
    const heading = trimmed.match(/^(#{1,6})\s+(.+)$/)

    if (heading) {
      return <h3 key={i}>{formatInline(heading[2])}</h3>
    }

    // Support bullet points
    if (
      trimmed.startsWith('* ') ||
      trimmed.startsWith('- ') ||
      trimmed.startsWith('• ')
    ) {
      return <p key={i}>• {formatInline(trimmed.replace(/^([*\-•])\s+/, ''))}</p>
    }

    // Support numbered lists
    if (/^\d+[.)]\s+/.test(trimmed)) {
      return <p key={i}>{formatInline(trimmed)}</p>
    }

    return <p key={i}>{formatInline(trimmed)}</p>
  })
}

function App() {
  const [page, setPage] = useState('Dashboard')
  const [topic, setTopic] = useState('')
  const [platform, setPlatform] = useState('Instagram')
  const [idea, setIdea] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [feedbackStatus, setFeedbackStatus] = useState('')
  const [isSavingFeedback, setIsSavingFeedback] = useState(false)
  const [audienceInsight, setAudienceInsight] = useState('')
  const [insightLoading, setInsightLoading] = useState(false)
  const [comment, setComment] = useState('')
  const [sentiment, setSentiment] = useState('')

  const nav = [
    ['▦', 'Dashboard'],
    ['✦', 'AI Content Studio'],
    ['◉', 'Sentiment Analysis'],
    ['◷', 'Best Time to Post'],
    ['◎', 'Audience Insights']
  ]

  async function generateIdea() {
    if (!topic.trim()) {
      setIdea('Please enter a topic first.')
      return
    }

    setIsGenerating(true)
    setIdea('Thinking using audience memories...')
    setFeedback('')
    setFeedbackStatus('')

    try {
      const response = await fetch('https://engageiq-backend-wqij.onrender.com/api/reflect', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          query: `Based on the stored audience preferences and previous feedback, create a unique and engaging ${platform} post about ${topic}. Avoid generic or repetitive suggestions. Include a catchy hook, useful points, an engaging question and relevant hashtags. Consider both liked and disliked content from previous feedback.`
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Request failed')
      }

      setIdea(data.answer || 'No suggestion was returned.')
    } catch (error) {
      console.error('Content generation error:', error)
      setIdea('Could not connect to Hindsight. Please check whether the backend is running.')
    } finally {
      setIsGenerating(false)
    }
  }

  async function saveFeedback(type) {
    if (!idea || isSavingFeedback || feedback) return

    setIsSavingFeedback(true)
    setFeedbackStatus('Saving your feedback...')

    try {
      const response = await fetch('https://engageiq-backend-wqij.onrender.com/api/retain', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          content: `User ${type} the generated ${platform} content about ${topic}. Content: ${idea}`
        })
      })

      if (!response.ok) {
        throw new Error('Could not save feedback')
      }

      setFeedback(type)
      setFeedbackStatus('Your feedback was saved to Hindsight!')
    } catch (error) {
      console.error('Feedback error:', error)
      setFeedbackStatus('Could not save feedback. Please try again.')
    } finally {
      setIsSavingFeedback(false)
    }
  }

  async function getAudienceInsights() {
    setInsightLoading(true)
    setAudienceInsight('Analyzing audience memories...')

    try {
      const response = await fetch('https://engageiq-backend-wqij.onrender.com/api/reflect', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          query: 'Analyze all stored EngageIQ audience preferences and feedback. Summarize preferred content styles, topics and formats. Identify both positive and negative feedback, explain conflicting preferences, identify repetitive or generic content, and recommend specific improvements based on stored audience history. Use clear headings and bullet points.'
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Could not retrieve insights')
      }

      setAudienceInsight(data.answer || 'No insights available.')
    } catch (error) {
      console.error('Audience insights error:', error)
      setAudienceInsight('Could not retrieve audience insights. Please check the backend.')
    } finally {
      setInsightLoading(false)
    }
  }

  function analyzeComment() {
    if (!comment.trim()) {
      setSentiment('Please enter a comment first.')
      return
    }

    const positive = [
      'love', 'great', 'amazing', 'good', 'excellent',
      'awesome', 'happy', 'beautiful', 'helpful', 'best'
    ]

    const negative = [
      'bad', 'poor', 'worst', 'hate', 'boring',
      'disappointed', 'awful', 'slow', 'terrible', 'problem'
    ]

    const words = comment.toLowerCase()
    const p = positive.filter(w => words.includes(w)).length
    const n = negative.filter(w => words.includes(w)).length

    const result = p > n
      ? 'Positive 😊'
      : n > p
        ? 'Negative ☹️'
        : 'Neutral 😐'

    setSentiment(`Result: ${result} — based on keyword analysis of your comment.`)
  }

  const bars = [38, 55, 44, 72, 60, 85, 68]

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">✦</div>
          <div>
            Engage<span>IQ</span>
            <small>INTELLIGENT SOCIAL GROWTH</small>
          </div>
        </div>

        <p className="menu-label">WORKSPACE</p>

        {nav.map(([icon, name]) => (
          <button
            key={name}
            className={`nav-item ${page === name ? 'active' : ''}`}
            onClick={() => setPage(name)}
          >
            <span>{icon}</span>{name}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="status-dot"></div>
          <div>
            <b>Agent status</b>
            <small>Demo environment active</small>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">SOCIAL MEDIA INTELLIGENCE</p>
            <h2>{page}</h2>
          </div>

          <div className="profile">
            <div className="avatar">E</div>
            <div>
              <b>EngageIQ User</b>
              <small>Workspace admin</small>
            </div>
          </div>
        </header>

        {page === 'Dashboard' && (
          <>
            <section className="welcome">
              <div>
                <p className="eyebrow">YOUR SOCIAL MEDIA OVERVIEW</p>
                <h1>Make every post <span>count.</span></h1>
                <p>
                  Understand your audience, discover what works,
                  and grow with smarter content decisions.
                </p>
              </div>
              <div className="welcome-symbol">✦</div>
            </section>

            <section className="stats">
              {[
                ['Total Reach', '24.8K', '+18.6%', '◉'],
                ['Engagement Rate', '6.42%', '+1.2%', '♡'],
                ['Total Followers', '8,420', '+12.4%', '♙'],
                ['Post Impressions', '56.2K', '+22.8%', '▤']
              ].map(([name, value, growth, icon]) => (
                <div className="stat-card" key={name}>
                  <div className="stat-top">
                    <span>{name}</span>
                    <b>{icon}</b>
                  </div>
                  <h2>{value}</h2>
                  <p><span>↗ {growth}</span> vs previous period</p>
                </div>
              ))}
            </section>

            <section className="content-grid">
              <div className="panel performance">
                <div className="panel-heading">
                  <div>
                    <h3>Engagement performance</h3>
                    <p>Weekly engagement overview · Demo data</p>
                  </div>
                  <span className="tag">Last 7 days</span>
                </div>

                <div className="chart">
                  <div className="chart-y">
                    <span>100</span><span>75</span><span>50</span>
                    <span>25</span><span>0</span>
                  </div>

                  <div className="chart-area">
                    <div className="grid-lines">
                      <i></i><i></i><i></i><i></i><i></i>
                    </div>

                    <div className="bars">
                      {bars.map((height, i) => (
                        <div className="bar-wrap" key={i}>
                          <div
                            className="bar"
                            style={{ height: `${height}%` }}
                          ></div>
                          <small>
                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                          </small>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Platform overview</h3>
                    <p>Illustrative engagement by platform</p>
                  </div>
                </div>

                {[
                  ['Instagram', '68%', 'instagram'],
                  ['Facebook', '45%', 'facebook'],
                  ['LinkedIn', '82%', 'linkedin'],
                  ['X / Twitter', '32%', 'twitter']
                ].map(([name, value, cls]) => (
                  <div className="platform" key={name}>
                    <div>
                      <b>{name}</b>
                      <span>{value}</span>
                    </div>
                    <div className="progress">
                      <i className={cls} style={{ width: value }}></i>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="content-grid lower-grid">
              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>✦ AI recommendations</h3>
                    <p>Suggestions based on sample engagement patterns</p>
                  </div>
                </div>

                <div className="recommendation">
                  <span>01</span>
                  <div>
                    <b>Try educational content</b>
                    <p>Tips and how-to posts may encourage more saves and shares.</p>
                  </div>
                </div>

                <div className="recommendation">
                  <span>02</span>
                  <div>
                    <b>Use interactive questions</b>
                    <p>Invite your audience to share opinions in the comments.</p>
                  </div>
                </div>

                <div className="recommendation">
                  <span>03</span>
                  <div>
                    <b>Experiment with short videos</b>
                    <p>Test short-form videos to improve content discovery.</p>
                  </div>
                </div>
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Audience snapshot</h3>
                    <p>Illustrative audience data</p>
                  </div>
                </div>

                <div className="audience-number">
                  72% <small>positive interactions</small>
                </div>

                <div className="sentiment-line">
                  <i></i><i></i><i></i>
                </div>

                <div className="sentiment-legend">
                  <span>● Positive 72%</span>
                  <span>● Neutral 18%</span>
                  <span>● Negative 10%</span>
                </div>

                <p className="note">Sample figures for prototype demonstration.</p>
              </div>
            </section>
          </>
        )}

        {page === 'AI Content Studio' && (
          <section className="panel tool-panel">
            <p className="eyebrow">CONTENT INTELLIGENCE</p>
            <h1>AI Content Studio ✦</h1>
            <p className="tool-description">
              Create content ideas tailored to your topic and social platform.
            </p>

            <label>What is your post topic?</label>
            <input
              value={topic}
              onChange={e => setTopic(e.target.value)}
              placeholder="e.g. Technology, education, product launch..."
            />

            <label>Select platform</label>
            <select
              value={platform}
              onChange={e => setPlatform(e.target.value)}
            >
              <option>Instagram</option>
              <option>Facebook</option>
              <option>LinkedIn</option>
              <option>X / Twitter</option>
            </select>

            <button
              className="primary-btn"
              onClick={generateIdea}
              disabled={isGenerating}
            >
              {isGenerating ? 'Generating...' : '✦ Generate content idea'}
            </button>

            {idea && (
              <div className="result">
                <b>Your content suggestion</b>
                <div>{formatResponse(idea)}</div>

                {!isGenerating &&
                  !idea.startsWith('Please enter') &&
                  !idea.startsWith('Could not connect') && (
                    <>
                      <p>Did you like this suggestion?</p>

                      <button
                        className="primary-btn"
                        onClick={() => saveFeedback('liked')}
                        disabled={!!feedback || isSavingFeedback}
                      >
                        👍 Like
                      </button>

                      <button
                        className="primary-btn"
                        onClick={() => saveFeedback('disliked')}
                        disabled={!!feedback || isSavingFeedback}
                      >
                        👎 Dislike
                      </button>

                      {feedbackStatus && (
                        <div className="result">
                          <b>{feedbackStatus}</b>
                        </div>
                      )}
                    </>
                  )}
              </div>
            )}
          </section>
        )}

        {page === 'Sentiment Analysis' && (
          <section className="panel tool-panel">
            <p className="eyebrow">AUDIENCE INTELLIGENCE</p>
            <h1>Sentiment Analysis ◉</h1>
            <p className="tool-description">
              Understand the tone of audience comments using a simple
              keyword-based demo analyzer.
            </p>

            <label>Paste an audience comment</label>
            <textarea
              value={comment}
              onChange={e => setComment(e.target.value)}
              placeholder="Type a social media comment here..."
            />

            <button className="primary-btn" onClick={analyzeComment}>
              Analyze sentiment
            </button>

            {sentiment && (
              <div className="result">
                <b>Analysis result</b>
                <p>{sentiment}</p>
              </div>
            )}
          </section>
        )}

        {page === 'Best Time to Post' && (
          <section className="panel tool-panel">
            <p className="eyebrow">POSTING INTELLIGENCE</p>
            <h1>Best Time to Post ◷</h1>
            <p className="tool-description">
              Illustrative posting schedule. Actual best times should be
              learned from account analytics.
            </p>

            {[
              'Monday · 6:00 PM',
              'Wednesday · 7:00 PM',
              'Friday · 5:30 PM',
              'Sunday · 11:00 AM'
            ].map((t, i) => (
              <div className="recommendation" key={t}>
                <span>0{i + 1}</span>
                <div>
                  <b>{t}</b>
                  <p>
                    {i === 1
                      ? 'Suggested time to test'
                      : 'Potential time slot to experiment with'}
                  </p>
                </div>
              </div>
            ))}
          </section>
        )}

        {page === 'Audience Insights' && (
          <section className="panel tool-panel">
            <p className="eyebrow">COMMUNITY INTELLIGENCE</p>
            <h1>Audience Insights ◎</h1>
            <p className="tool-description">
              Insights based on audience preferences and feedback stored in Hindsight.
            </p>

            <button
              className="primary-btn"
              onClick={getAudienceInsights}
              disabled={insightLoading}
            >
              {insightLoading
                ? 'Analyzing...'
                : '✦ Generate audience insights'}
            </button>

            {audienceInsight && (
              <div className="result">
                <b>Hindsight audience insights</b>
                <div>{formatResponse(audienceInsight)}</div>
              </div>
            )}
          </section>
        )}

        <footer>
          EngageIQ <span>·</span> Intelligent Social Media Engagement
          <span>·</span> Prototype Demo
        </footer>
      </main>
    </div>
  )
}

export default App
