import { ChangeEvent, useState, useEffect } from "react";
import { useSentenceStore } from "./store/sentenceStore";
import { Link } from "@tanstack/react-router";
import { Clock, BookOpen, PlusCircle, PlayCircle, Save, Bookmark, Layers, Type } from "lucide-react";
import { TOPIC_ICONS } from "./lib/constants";
import { useTranslation } from "react-i18next";

const App = () => {
  const { t } = useTranslation();
  const [selectedTopic, setSelectedTopic] = useState('physics')
  const [eclipsedTime, setEclipsedTime] = useState(60)
  const [recentSavedTexts, setRecentSavedTexts] = useState<Array<{ id: string; label: string; text: string; type: string }>>([]);

  useEffect(() => {
    const savedTexts = localStorage.getItem("customTextData");
    if (savedTexts) {
      const texts = JSON.parse(savedTexts);
      setRecentSavedTexts(texts.slice(-3).reverse());
    }
  }, []);

  const handleSelectChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSelectedTopic(event.target.value);
  };

  const handleEclipsedChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setEclipsedTime(parseInt(event.target.value));
  };

  const { getAllTopics } = useSentenceStore();
  const topics = getAllTopics();
  const { sentences } = useSentenceStore();

  const getTopicIcon = (topic: string) => {
    return TOPIC_ICONS[topic.toLowerCase()] || TOPIC_ICONS.default;
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Subtle ambient glow behind the hero */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[60%] bg-primary/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute top-[-5%] right-[-10%] w-[35%] h-[50%] bg-violet-600/15 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div className="relative z-10 pt-20 pb-16 lg:pt-24 lg:pb-24">
        <div className="hm-container">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12">
            {/* Hero content */}
            <div className="lg:col-span-6 space-y-4">
              <div className="hm-badge">Typing practice · topics · timed tests · lessons</div>
              <h1 className="hm-headline">
                Type faster. Think less. Build better.
              </h1>
              <p className="hm-lede">
                Pick a topic, set your time, and start typing. Track speed and accuracy in real time — no account required.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link to="/practice" search={{ topic: selectedTopic, eclipsedTime }} className="hm-btn-primary">
                  <PlayCircle className="w-5 h-5" />
                  {t('common.startPractice')}
                </Link>
                <Link to="/lessons" className="hm-btn-sm flex items-center whitespace-nowrap">
                  <BookOpen className="w-4 h-4" />
                  Lessons
                </Link>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Type className="w-4 h-4 text-primary/60" />
                  <span className="text-[var(--hm-text)] font-medium">WPM &amp; accuracy tracking</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-primary/60" />
                  <span className="text-[var(--hm-text)] font-medium">10+ topics to practise</span>
                </div>
              </div>
            </div>

            {/* Typing preview panel (right side, media role) */}
            <div className="lg:col-span-6 mt-10 lg:mt-0">
              <div className="hm-card p-0 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/40" />
                <div className="relative p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-xs font-medium hm-text">Live preview</span>
                    </div>
                    <span className="text-xs hm-text-muted">60s · physics</span>
                  </div>
                  <div className="text-center space-y-3">
                    <div className="text-[clamp(1.25rem,4vw,1.75rem)] font-mono hm-text font-bold leading-tight">
                      The quick brown fox jumps over the lazy dog
                    </div>
                    <div className="flex items-center justify-center gap-1 hm-text-muted">
                      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="w-1 h-1 rounded-full hm-surface-2 animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                      ))}
                    </div>
                    <p className="text-xs hm-text-muted max-w-xs mx-auto">Start typing to begin the timer</p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs hm-text-muted text-center">Preview — click “Start practise” to begin a real session</p>
            </div>
          </div>
        </div>
      </div>

      {/* Practise controls — core feature, kept as-is functionality */}
      <section className="hm-section border-y hm-border hm-surface">
        <div className="hm-container">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="hm-card">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium hm-text flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-primary/70" />
                      {t('common.selectTopic')}
                    </label>
                    <select 
                      value={selectedTopic} 
                      onChange={handleSelectChange} 
                      className="select select-bordered w-full hm-surface-2 hm-border hm-text"
                    >
                      <option value="" disabled>{t('common.chooseTopic')}</option>
                      {topics.map(topic => (
                        <option key={topic} value={topic} className="flex items-center gap-2">
                          {getTopicIcon(topic)} {topic} ({sentences.filter(sen => sen.topic === topic).length})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium hm-text flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary/70" />
                      {t('common.practiceDuration')}
                    </label>
                    <select 
                      value={eclipsedTime} 
                      onChange={handleEclipsedChange} 
                      className="select select-bordered w-full hm-surface-2 hm-border hm-text"
                    >
                      <option value="" disabled>{t('common.selectDuration')}</option>
                      <option value={30}>30 {t('common.seconds')}</option>
                      <option value={60}>1 {t('common.minute')}</option>
                      <option value={120}>2 {t('common.minutes')}</option>
                      <option value={0}>{t('common.noTimeLimit')}</option>
                    </select>
                  </div>

                  <Link 
                    className="hm-btn-primary w-full mt-2" 
                    to='/practice' 
                    search={{ topic: selectedTopic, eclipsedTime: eclipsedTime }}
                  >
                    <PlayCircle className="w-5 h-5" />
                    {t('common.startPractice')}
                  </Link>

                  <div className="grid grid-cols-2 gap-3 pt-4 border-t hm-border">
                    <Link className="hm-btn-outline w-full gap-2 hover:hm-surface" to='/saved-text'>
                      <Save className="w-4 h-4" />
                      <span className="hidden sm:inline">{t('common.savedText')}</span>
                    </Link>
                    <Link className="hm-btn-outline w-full gap-2 hover:hm-surface" to='/custom-text'>
                      <PlusCircle className="w-4 h-4" />
                      <span className="hidden sm:inline">{t('common.createCustomText')}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              {recentSavedTexts.length > 0 ? (
                <div className="hm-card">
                  <div className="space-y-2 mb-4">
                    <label className="text-sm font-medium hm-text flex items-center gap-2">
                      <Bookmark className="w-4 h-4 text-primary/70" />
                      Recent saved texts
                    </label>
                  </div>
                  <div className="space-y-3">
                    {recentSavedTexts.map((text) => (
                      <Link
                        key={text.id}
                        to="/practice"
                        search={{ 
                          savedTextId: parseInt(text.id),
                          eclipsedTime: 60,
                          topic: text.type || 'paragraph'
                        }}
                        className="block"
                      >
                        <div className="hm-surface border hm-border rounded-lg p-3 hover:hm-surface-2 transition-colors">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium hm-text truncate">{text.label}</span>
                            <span className="text-xs border hm-border rounded-full px-2 py-0.5 hm-text-muted">{text.type || 'paragraph'}</span>
                          </div>
                          <p className="text-xs hm-text-muted truncate">{text.text}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="hm-card text-center">
                  <div className="space-y-3">
                    <div className="flex justify-center">
                      <PlusCircle className="w-10 h-10 hm-text-muted" />
                    </div>
                    <h3 className="text-lg font-medium hm-text">No saved texts yet</h3>
                    <p className="text-sm hm-text-muted">Start by creating your own custom text for practice.</p>
                    <Link to="/custom-text" className="hm-btn-primary inline-block mt-2 gap-2">
                      <PlusCircle className="w-4 h-4" />
                      Create new text
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App;
