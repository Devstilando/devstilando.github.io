import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Story } from '@/components/Story';
import { Process } from '@/components/Process';
import { Services } from '@/components/Services';
import { Why } from '@/components/Why';
import { Experience } from '@/components/Experience';
import { Clients } from '@/components/Clients';
import { Contact } from '@/components/Contact';
import { content } from '@/lib/content';

const NOTICE_MS = 6000;

const detectLanguage = () => {
  const lang = (navigator.language || '').toLowerCase();
  return lang.startsWith('es') ? 'es' : 'en';
};

const readTheme = () => {
  try {
    return localStorage.getItem('dv-theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
};

const Index = () => {
  const [language, setLanguage] = useState(detectLanguage);
  const [theme, setTheme] = useState(readTheme);
  const [showNotice, setShowNotice] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const t = content[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Redirección de formsubmit.co: /?messageSent=success
  useEffect(() => {
    if (searchParams.get('messageSent') === 'success') {
      setShowNotice(true);
      navigate('/', { replace: true });
    }
  }, [searchParams, navigate]);

  useEffect(() => {
    if (!showNotice) return undefined;
    const timer = setTimeout(() => setShowNotice(false), NOTICE_MS);
    return () => clearTimeout(timer);
  }, [showNotice]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('dv-theme', next);
    } catch {
      // sin almacenamiento: el tema solo dura la sesión
    }
  };

  return (
    <div className="dv dv-root" data-theme={theme}>
      <Header
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      {showNotice && (
        <div className="dvl-notice">
          <div className="dv-toast dv-toast--success" role="status">
            <span className="dv-toast__mark" aria-hidden="true" />
            <div>
              <p className="dv-label">{t.sent.label}</p>
              <p className="dv-toast__title">{t.sent.title}</p>
            </div>
            <button type="button" className="dv-toast__x" aria-label={t.sent.close} onClick={() => setShowNotice(false)}>✕</button>
          </div>
        </div>
      )}
      <main>
        <Hero t={{ ...t.hero }} />
        {/* <Stats t={t.stats} /> — oculta por ahora, el componente se conserva */}
        <Story t={t.story} />
        <Experience t={t.experience} />
        <Process t={t.process} />
        <Services t={t.services} batchPrefix={language === 'es' ? 'Lote' : 'Batch'} />
        <Why t={t.why} />
        <Clients t={t.clients} />
        <Contact t={t.contact} footer={t.footer} />
      </main>
    </div>
  );
};

export default Index;
