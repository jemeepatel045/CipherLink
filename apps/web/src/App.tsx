import { useState } from 'react'
import {
  ShieldCheck, MessageCircle, Settings, Search,
  SquarePen, Send, ArrowLeft, Info, LockKeyhole,
  X, Waves
} from 'lucide-react'
import './App.css'

const contacts = [
  { id: 1, name: 'Alex Morgan', initials: 'AM', color: '#0077ff' },
  { id: 2, name: 'Sarah Chen', initials: 'SC', color: '#0d9488' },
  { id: 3, name: 'Dev Team', initials: 'DT', color: '#7654d6' },
  { id: 4, name: 'David Miller', initials: 'DM', color: '#b47634' },
]

type Message = {
  id: string
  text: string
  own: boolean
  time: string
}

const initialMessages: Record<number, Message[]> = {
  1: [
    { id: '1', text: 'Hey Jemee! Welcome to CipherLink.', own: false, time: '11:40 AM' },
    { id: '2', text: 'The Cyber Ocean theme looks incredible!', own: true, time: '11:41 AM' },
    { id: '3', text: 'Excited to see what we build next.', own: false, time: '11:42 AM' },
  ],
  2: [],
  3: [],
  4: [],
}

function App() {
  const [active, setActive] = useState(1)
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState(initialMessages)
  const [privacy, setPrivacy] = useState(true)
  const [mobileChat, setMobileChat] = useState(false)
  const [settings, setSettings] = useState(false)

  const contact = contacts.find(c => c.id === active)!

  function sendMessage(e: React.FormEvent) {
    e.preventDefault()
    if (!draft.trim()) return

    const message: Message = {
      id: crypto.randomUUID(),
      text: draft.trim(),
      own: true,
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit', minute: '2-digit'
      }),
    }

    setMessages(previous => ({
      ...previous,
      [active]: [...(previous[active] || []), message],
    }))
    setDraft('')
  }

  function openContact(id: number) {
    setActive(id)
    setDraft('')
    setMobileChat(true)
  }

  return (
    <div className={`app ${mobileChat ? 'mobile-chat' : ''}`}>
      <nav className="rail">
        <div className="logo"><Waves size={25} /></div>
        <button aria-label="Messages" onClick={() => {
          setSettings(false)
          setMobileChat(false)
        }}><MessageCircle /></button>
        <button aria-label="Privacy" onClick={() => setPrivacy(!privacy)}>
          <ShieldCheck />
        </button>
        <button className="settings-button" aria-label="Settings"
          onClick={() => setSettings(!settings)}>
          <Settings />
        </button>
        <div className="my-avatar">JP</div>
      </nav>

      <aside className="sidebar">
        <div className="brand">
          <h2>Cipher<span>Link</span></h2>
          <small>PRIVATE BY DESIGN.</small>
        </div>
        <div className="section-heading">
          <h1>Messages</h1>
          <button aria-label="Find conversation"
            onClick={() => document.getElementById('search')?.focus()}>
            <SquarePen size={20} />
          </button>
        </div>

        <div className="search">
          <Search size={18} />
          <input id="search" placeholder="Search conversations"
            value={query} onChange={e => setQuery(e.target.value)} />
        </div>

        <p className="eyebrow">CONVERSATIONS</p>

        <div className="contacts">
          {contacts.filter(c =>
            c.name.toLowerCase().includes(query.toLowerCase())
          ).map(c => (
            <button key={c.id}
              className={`contact ${active === c.id ? 'active' : ''}`}
              onClick={() => openContact(c.id)}>
              <div className="avatar" style={{ background: c.color }}>
                {c.initials}
              </div>
              <div className="contact-info">
                <strong>{c.name}</strong>
                <small>
                  {messages[c.id]?.at(-1)?.text || 'Start a conversation'}
                </small>
              </div>
            </button>
          ))}
        </div>

        <div className="sidebar-footer">
          <span className="status-dot" />
          Local development mode
        </div>
      </aside>

      <main className="chat">
        <header className="chat-header">
          <button className="back" aria-label="Back"
            onClick={() => setMobileChat(false)}>
            <ArrowLeft />
          </button>
          <div className="avatar" style={{ background: contact.color }}>
            {contact.initials}
          </div>
          <div className="header-name">
            <strong>{contact.name}</strong>
            <small>Demo conversation</small>
          </div>
          <button aria-label="Conversation information"
            onClick={() => setPrivacy(!privacy)}><Info /></button>
        </header>

        <section className="conversation" aria-live="polite">
          <div className="security-notice">
            <LockKeyhole size={14} />
            Local preview · Encryption not connected
          </div>
          <div className="date-label">TODAY</div>

          {(messages[active] || []).map(message => (
            <div key={message.id}
              className={`message-row ${message.own ? 'own' : ''}`}>
              <div className="bubble">
                <p>{message.text}</p>
                <small>{message.time}</small>
              </div>
            </div>
          ))}

          {!messages[active]?.length && (
            <div className="empty">
              <MessageCircle size={40} />
              <h3>Start a conversation</h3>
              <p>Send your first local demo message.</p>
            </div>
          )}
        </section>

        <form className="composer" onSubmit={sendMessage}>
          <input placeholder="Write a message..."
            aria-label="Message" value={draft}
            onChange={e => setDraft(e.target.value)} />
          <button className="send" disabled={!draft.trim()}
            aria-label="Send message" type="submit">
            <Send size={20} />
          </button>
        </form>
      </main>

      {privacy && (
        <aside className="privacy">
          <div className="section-heading">
            <h3>Privacy center</h3>
            <button aria-label="Close privacy panel"
              onClick={() => setPrivacy(false)}><X size={18} /></button>
          </div>
          <div className="shield-art"><ShieldCheck size={48} /></div>
          <h2>Privacy first.</h2>
          <p>Your conversations deserve protection.</p>
          <div className="privacy-card">
            <small>SECURITY STATUS</small>
            {['End-to-end encryption', 'Identity verification',
              'Secure key exchange', 'Forward secrecy'].map(item => (
              <div className="security-item" key={item}>
                <span>{item}</span><small>Planned</small>
              </div>
            ))}
          </div>
          <p className="disclaimer">
            This interface uses local demo data.
            Do not enter sensitive information.
          </p>
        </aside>
      )}

      {settings && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="section-heading">
              <h2>Settings</h2>
              <button aria-label="Close settings"
                onClick={() => setSettings(false)}><X /></button>
            </div>
            <p>Profile: Jemee Patel</p>
            <p>Theme: Cyber Ocean</p>
            <p>Version: 0.1.0-alpha</p>
            <p>Mode: Local development</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
