import { useMemo, useState } from 'react'
import './App.css'

const ANIMALS = [
  {
    id: 'tiger',
    name: 'Bengal Tiger',
    type: 'Mammal',
    habitat: 'Tropical forests & grasslands',
    diet: 'Carnivore',
    status: 'Endangered',
    lifespan: '10–15 years (wild)',
    fact: 'A tiger’s stripes are as unique as a human fingerprint.',
    image:
      'https://images.unsplash.com/photo-1549480017-d76466a4b7e8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'elephant',
    name: 'African Elephant',
    type: 'Mammal',
    habitat: 'Savannas & forests',
    diet: 'Herbivore',
    status: 'Endangered',
    lifespan: '60–70 years',
    fact: 'Elephants communicate using low rumbles that can travel for miles.',
    image:
      'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'turtle',
    name: 'Sea Turtle',
    type: 'Reptile',
    habitat: 'Oceans & coastal beaches',
    diet: 'Omnivore',
    status: 'Threatened',
    lifespan: '50+ years',
    fact: 'Sea turtles return to the same beach where they were born to nest.',
    image:
      'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'polar-bear',
    name: 'Polar Bear',
    type: 'Mammal',
    habitat: 'Arctic sea ice',
    diet: 'Carnivore',
    status: 'Vulnerable',
    lifespan: '20–25 years',
    fact: 'Polar bear fur is actually transparent; it looks white because it reflects light.',
    image:
      'https://images.unsplash.com/photo-1589656966895-2f33e7653819?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'rhino',
    name: 'Black Rhino',
    type: 'Mammal',
    habitat: 'Scrublands & savannas',
    diet: 'Herbivore',
    status: 'Critically Endangered',
    lifespan: '35–50 years',
    fact: 'Rhinos have poor eyesight but an excellent sense of smell and hearing.',
    image:
      'https://images.unsplash.com/photo-1598894000396-bc30e0996899?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'eagle',
    name: 'Bald Eagle',
    type: 'Bird',
    habitat: 'Lakes, rivers & coasts',
    diet: 'Carnivore',
    status: 'Least Concern',
    lifespan: '20–30 years',
    fact: 'Bald eagles build the largest nests of any North American bird.',
    image:
      'https://images.unsplash.com/photo-1611689342806-0863700ce1e4?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'panda',
    name: 'Giant Panda',
    type: 'Mammal',
    habitat: 'Mountain bamboo forests',
    diet: 'Herbivore',
    status: 'Vulnerable',
    lifespan: '20 years (wild)',
    fact: 'Pandas spend up to 14 hours a day eating bamboo.',
    image:
      'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'frog',
    name: 'Red-Eyed Tree Frog',
    type: 'Amphibian',
    habitat: 'Rainforests',
    diet: 'Insectivore',
    status: 'Least Concern',
    lifespan: '5 years',
    fact: 'Their bright red eyes startle predators, giving the frog a chance to escape.',
    image:
      'https://images.unsplash.com/photo-1559253664-ca249d4608c6?auto=format&fit=crop&w=1200&q=80',
  },
]

const THREATS = [
  {
    title: 'Habitat Loss',
    level: 'Critical',
    impact: 'Forests, wetlands, and grasslands are shrinking due to farming, mining, and urban growth.',
    affected: 'Tigers, elephants, orangutans',
    icon: '🌲',
  },
  {
    title: 'Poaching & Illegal Trade',
    level: 'Critical',
    impact: 'Animals are hunted for ivory, horns, skins, and the exotic pet trade.',
    affected: 'Rhinos, elephants, pangolins',
    icon: '⚠️',
  },
  {
    title: 'Climate Change',
    level: 'High',
    impact: 'Rising temperatures and melting ice disrupt food chains and migration patterns.',
    affected: 'Polar bears, sea turtles, penguins',
    icon: '🌡️',
  },
  {
    title: 'Plastic Pollution',
    level: 'High',
    impact: 'Plastic waste chokes oceans and is mistaken for food by marine life.',
    affected: 'Sea turtles, seabirds, whales',
    icon: '🧴',
  },
  {
    title: 'Human-Wildlife Conflict',
    level: 'Moderate',
    impact: 'As habitats overlap, animals and people compete for space and resources.',
    affected: 'Elephants, big cats, wolves',
    icon: '🏘️',
  },
]

const SOLUTIONS = [
  {
    title: 'Protect Habitats',
    description:
      'Support national parks, wildlife corridors, and community reserves that give animals safe space to live and migrate.',
    action: 'Support protected areas',
    icon: '🛡️',
  },
  {
    title: 'Reduce Plastic Use',
    description:
      'Choose reusable bags, bottles, and containers to keep plastic out of oceans and rivers.',
    action: 'Use less single-use plastic',
    icon: '♻️',
  },
  {
    title: 'Fight Illegal Wildlife Trade',
    description:
      'Never buy products made from endangered animals and report suspicious wildlife trade.',
    action: 'Buy responsibly',
    icon: '🚫',
  },
  {
    title: 'Support Conservation Groups',
    description:
      'Donate, volunteer, or spread awareness for organizations working to protect endangered species.',
    action: 'Get involved locally',
    icon: '🤝',
  },
  {
    title: 'Live Climate-Smart',
    description:
      'Save energy, reduce waste, and choose sustainable transport to slow climate change.',
    action: 'Shrink your footprint',
    icon: '🌍',
  },
  {
    title: 'Educate & Inspire',
    description:
      'Share knowledge about wildlife with friends, family, and your community to build a culture of care.',
    action: 'Spread the word',
    icon: '📚',
  },
]

const QUIZ = [
  {
    question: 'What is the biggest threat facing most endangered animals today?',
    options: ['Loud noises', 'Habitat loss', 'Too much rain', 'Cold weather'],
    answer: 1,
    explanation: 'Habitat loss from human activity is the leading driver of species decline worldwide.',
  },
  {
    question: 'Which animal is most affected by melting Arctic sea ice?',
    options: ['Bengal Tiger', 'African Elephant', 'Polar Bear', 'Bald Eagle'],
    answer: 2,
    explanation: 'Polar bears rely on sea ice to hunt seals, their main food source.',
  },
  {
    question: 'What is one simple way to help marine animals like sea turtles?',
    options: ['Use more plastic', 'Reduce single-use plastic', 'Feed them bread', 'Keep them as pets'],
    answer: 1,
    explanation: 'Reducing plastic waste helps prevent turtles from ingesting or getting tangled in debris.',
  },
  {
    question: 'Why is poaching dangerous for species like the black rhino?',
    options: [
      'It makes them run faster',
      'It reduces populations faster than they can recover',
      'It helps them find food',
      'It has no real effect',
    ],
    answer: 1,
    explanation: 'Rhinos reproduce slowly, so illegal hunting can push them toward extinction quickly.',
  },
  {
    question: 'What does a wildlife corridor do?',
    options: [
      'Connects separated habitats so animals can move safely',
      'Keeps animals in cages',
      'Blocks animals from migrating',
      'Replaces natural forests with roads',
    ],
    answer: 0,
    explanation: 'Corridors connect fragmented habitats, supporting migration, breeding, and genetic diversity.',
  },
]

function statusClass(status) {
  const s = status.toLowerCase()
  if (s.includes('critical')) return 'status critical'
  if (s.includes('endangered')) return 'status endangered'
  if (s.includes('vulnerable') || s.includes('threatened')) return 'status vulnerable'
  return 'status safe'
}

function threatClass(level) {
  const l = level.toLowerCase()
  if (l === 'critical') return 'threat-level critical'
  if (l === 'high') return 'threat-level high'
  return 'threat-level moderate'
}

export default function App() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [selectedAnimal, setSelectedAnimal] = useState(ANIMALS[0])
  const [quizIndex, setQuizIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showResult, setShowResult] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const types = ['All', ...Array.from(new Set(ANIMALS.map((a) => a.type)))]

  const filteredAnimals = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ANIMALS.filter((a) => {
      const matchesType = filter === 'All' || a.type === filter
      const matchesQuery =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.habitat.toLowerCase().includes(q) ||
        a.type.toLowerCase().includes(q) ||
        a.status.toLowerCase().includes(q)
      return matchesType && matchesQuery
    })
  }, [query, filter])

  const score = QUIZ.reduce((acc, q, i) => acc + (answers[i] === q.answer ? 1 : 0), 0)
  const currentQuestion = QUIZ[quizIndex]
  const picked = answers[quizIndex]

  function handlePick(optionIndex) {
    if (picked !== undefined) return
    setAnswers((prev) => ({ ...prev, [quizIndex]: optionIndex }))
  }

  function nextQuestion() {
    if (quizIndex < QUIZ.length - 1) {
      setQuizIndex((i) => i + 1)
    } else {
      setShowResult(true)
    }
  }

  function restartQuiz() {
    setQuizIndex(0)
    setAnswers({})
    setShowResult(false)
  }

  function scrollTo(id) {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMenuOpen(false)
  }

  return (
    <div className="app">
      <header className="nav">
        <div className="nav-inner">
          <button className="brand" onClick={() => scrollTo('home')} aria-label="Go to top">
            <span className="brand-mark">🐾</span>
            <span className="brand-name">
              Wild<span>Guard</span>
            </span>
          </button>

          <button
            className={`menu-toggle ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <button onClick={() => scrollTo('home')}>Home</button>
            <button onClick={() => scrollTo('animals')}>Animals</button>
            <button onClick={() => scrollTo('threats')}>Threats</button>
            <button onClick={() => scrollTo('solutions')}>Solutions</button>
            <button onClick={() => scrollTo('quiz')} className="nav-cta">
              Take the Quiz
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">The Animal Life System</p>
            <h1>
              Protect the wild.
              <span className="hero-accent"> Preserve the future.</span>
            </h1>
            <p className="hero-lead">
              Discover how animals live, the dangers they face, and the real solutions that can
              keep our planet thriving for generations to come.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => scrollTo('animals')}>
                Explore Animals
              </button>
              <button className="btn btn-outline" onClick={() => scrollTo('threats')}>
                See the Threats
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-num">1M+</span>
                <span className="stat-label">Species at risk</span>
              </div>
              <div className="stat">
                <span className="stat-num">8</span>
                <span className="stat-label">Featured animals</span>
              </div>
              <div className="stat">
                <span className="stat-num">1</span>
                <span className="stat-label">Planet to protect</span>
              </div>
            </div>
          </div>
          <a className="scroll-hint" href="#animals" onClick={(e) => { e.preventDefault(); scrollTo('animals') }}>
            <span>Scroll to explore</span>
            <span className="scroll-arrow">↓</span>
          </a>
        </section>

        <section className="section section-animals" id="animals">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Meet the wildlife</p>
              <h2>Animal Life Profiles</h2>
              <p className="section-lead">
                Search and explore animals to learn about their habitats, diets, and the challenges
                they face in the wild.
              </p>
            </div>

            <div className="explorer">
              <div className="explorer-controls">
                <div className="search-wrap">
                  <span className="search-icon" aria-hidden="true">🔍</span>
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search by name, habitat, or status..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label="Search animals"
                  />
                  {query && (
                    <button className="clear-search" onClick={() => setQuery('')} aria-label="Clear search">
                      ×
                    </button>
                  )}
                </div>
                <div className="filters">
                  {types.map((t) => (
                    <button
                      key={t}
                      className={`filter-pill ${filter === t ? 'active' : ''}`}
                      onClick={() => setFilter(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <p className="results-count">
                Showing <strong>{filteredAnimals.length}</strong>{' '}
                {filteredAnimals.length === 1 ? 'animal' : 'animals'}
              </p>

              <div className="animal-layout">
                <div className="animal-grid">
                  {filteredAnimals.length === 0 ? (
                    <div className="empty-state">
                      <span className="empty-icon">🦎</span>
                      <h3>No animals found</h3>
                      <p>Try a different name, habitat, or filter.</p>
                    </div>
                  ) : (
                    filteredAnimals.map((animal) => (
                      <button
                        key={animal.id}
                        className={`animal-card ${selectedAnimal.id === animal.id ? 'selected' : ''}`}
                        onClick={() => setSelectedAnimal(animal)}
                      >
                        <div className="animal-card-image">
                          <img src={animal.image} alt={animal.name} loading="lazy" />
                          <span className={statusClass(animal.status)}>{animal.status}</span>
                        </div>
                        <div className="animal-card-body">
                          <p className="animal-type">{animal.type}</p>
                          <h3>{animal.name}</h3>
                          <p className="animal-habitat">{animal.habitat}</p>
                        </div>
                      </button>
                    ))
                  )}
                </div>

                <aside className="animal-detail" aria-live="polite">
                  <div className="detail-image">
                    <img src={selectedAnimal.image} alt={selectedAnimal.name} />
                    <div className="detail-image-overlay">
                      <span className={statusClass(selectedAnimal.status)}>{selectedAnimal.status}</span>
                    </div>
                  </div>
                  <div className="detail-body">
                    <p className="eyebrow">Animal profile</p>
                    <h3>{selectedAnimal.name}</h3>
                    <p className="detail-fact">
                      <span className="fact-label">Fun fact:</span> {selectedAnimal.fact}
                    </p>
                    <dl className="detail-grid">
                      <div>
                        <dt>Type</dt>
                        <dd>{selectedAnimal.type}</dd>
                      </div>
                      <div>
                        <dt>Habitat</dt>
                        <dd>{selectedAnimal.habitat}</dd>
                      </div>
                      <div>
                        <dt>Diet</dt>
                        <dd>{selectedAnimal.diet}</dd>
                      </div>
                      <div>
                        <dt>Lifespan</dt>
                        <dd>{selectedAnimal.lifespan}</dd>
                      </div>
                    </dl>
                    <div className="detail-note">
                      <span className="note-dot" />
                      <p>
                        Protecting the <strong>{selectedAnimal.name.toLowerCase()}</strong> means
                        protecting the whole ecosystem it depends on.
                      </p>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-threats" id="threats">
          <div className="container">
            <div className="section-head section-head-row">
              <div>
                <p className="eyebrow eyebrow-danger">The danger zone</p>
                <h2>Threats to Wildlife</h2>
                <p className="section-lead">
                  These are the biggest dangers pushing animal species toward decline. Understanding
                  them is the first step toward change.
                </p>
              </div>
              <div className="threat-banner">
                <span className="threat-banner-icon">!</span>
                <div>
                  <strong>Act before it&apos;s too late</strong>
                  <p>Every action counts.</p>
                </div>
              </div>
            </div>

            <div className="threat-grid">
              {THREATS.map((threat) => (
                <article className="threat-card" key={threat.title}>
                  <div className="threat-card-top">
                    <span className="threat-icon">{threat.icon}</span>
                    <span className={threatClass(threat.level)}>{threat.level} risk</span>
                  </div>
                  <h3>{threat.title}</h3>
                  <p className="threat-impact">{threat.impact}</p>
                  <div className="threat-affected">
                    <span className="affected-label">Affected:</span>
                    <span>{threat.affected}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-solutions" id="solutions">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Be part of the solution</p>
              <h2>How We Can Help</h2>
              <p className="section-lead">
                Small choices add up to big protection. Here are practical ways everyone can help
                animals thrive.
              </p>
            </div>

            <div className="solutions-grid">
              {SOLUTIONS.map((s) => (
                <article className="solution-card" key={s.title}>
                  <div className="solution-icon-wrap">
                    <span className="solution-icon">{s.icon}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <span className="solution-action">
                    <span className="action-check">✓</span> {s.action}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-quiz" id="quiz">
          <div className="container quiz-layout">
            <div className="quiz-intro">
              <p className="eyebrow">Test your knowledge</p>
              <h2>Wildlife Quiz</h2>
              <p className="section-lead">
                How much do you know about animal life and conservation? Take this quick quiz and
                find out.
              </p>
              <div className="quiz-perks">
                <div className="perk"><span className="perk-icon">🧠</span><span>5 quick questions</span></div>
                <div className="perk"><span className="perk-icon">⚡</span><span>Instant feedback</span></div>
                <div className="perk"><span className="perk-icon">🌱</span><span>Learn as you go</span></div>
              </div>
            </div>

            <div className="quiz-card">
              {!showResult ? (
                <>
                  <div className="quiz-progress">
                    <div className="quiz-progress-top">
                      <span>Question {quizIndex + 1} of {QUIZ.length}</span>
                      <span>{Math.round(((quizIndex + (picked !== undefined ? 1 : 0)) / QUIZ.length) * 100)}%</span>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${((quizIndex + (picked !== undefined ? 1 : 0)) / QUIZ.length) * 100}%` }}
                      />
                    </div>
                  </div>

                  <h3 className="quiz-question">{currentQuestion.question}</h3>

                  <div className="quiz-options">
                    {currentQuestion.options.map((opt, i) => {
                      let cls = 'quiz-option'
                      if (picked !== undefined) {
                        if (i === currentQuestion.answer) cls += ' correct'
                        else if (i === picked) cls += ' wrong'
                        else cls += ' dim'
                      }
                      return (
                        <button key={i} className={cls} onClick={() => handlePick(i)} disabled={picked !== undefined}>
                          <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                          <span className="option-text">{opt}</span>
                        </button>
                      )
                    })}
                  </div>

                  {picked !== undefined && (
                    <div className={`quiz-feedback ${picked === currentQuestion.answer ? 'good' : 'bad'}`}>
                      <strong>{picked === currentQuestion.answer ? 'Correct!' : 'Not quite.'}</strong>{' '}
                      {currentQuestion.explanation}
                    </div>
                  )}

                  <div className="quiz-actions">
                    <button className="btn btn-primary" onClick={nextQuestion} disabled={picked === undefined}>
                      {quizIndex < QUIZ.length - 1 ? 'Next Question' : 'See My Score'}
                    </button>
                  </div>
                </>
              ) : (
                <div className="quiz-result">
                  <div className="result-badge">{score === QUIZ.length ? '🏆' : score >= 3 ? '🌿' : '🌱'}</div>
                  <p className="eyebrow">Your result</p>
                  <h3 className="result-score">
                    {score} <span>/ {QUIZ.length}</span>
                  </h3>
                  <p className="result-message">
                    {score === QUIZ.length
                      ? 'Perfect! You are a true wildlife champion.'
                      : score >= 3
                        ? 'Great job! You know a lot about protecting wildlife.'
                        : 'Good start! Explore the sections above and try again.'}
                  </p>
                  <div className="result-bar">
                    <div className="result-bar-fill" style={{ width: `${(score / QUIZ.length) * 100}%` }} />
                  </div>
                  <button className="btn btn-primary" onClick={restartQuiz}>Try Again</button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="cta-band">
          <div className="container cta-inner">
            <div>
              <h2>Every species matters.</h2>
              <p>Together we can protect animal life and keep our planet in balance.</p>
            </div>
            <button className="btn btn-primary" onClick={() => scrollTo('solutions')}>See How to Help</button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <div className="brand brand-static">
              <span className="brand-mark">🐾</span>
              <span className="brand-name">Wild<span>Guard</span></span>
            </div>
            <p>An animal life system model built to inspire awareness and action for wildlife.</p>
          </div>
          <div className="footer-links">
            <h4>Explore</h4>
            <button onClick={() => scrollTo('animals')}>Animals</button>
            <button onClick={() => scrollTo('threats')}>Threats</button>
            <button onClick={() => scrollTo('solutions')}>Solutions</button>
            <button onClick={() => scrollTo('quiz')}>Quiz</button>
          </div>
          <div className="footer-note">
            <h4>Our message</h4>
            <p>"The greatness of a nation can be judged by the way its animals are treated."</p>
            <span className="footer-quote-attr">— Mahatma Gandhi</span>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <span>© 2026 WildGuard. Built with care for every living creature.</span>
            <span className="footer-tag">🌿 Protect • Respect • Coexist</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
