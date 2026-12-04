import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Code2,
  Wrench,
  ExternalLink,
  Eye,
  Send,
  Github,
  Mail,
  ChevronDown,
  Briefcase,
  Menu,
  X,
  Globe2,
  Check,
} from "lucide-react";

const petProjects = [
  {
    title: "telegram-chat — веб-клиент Telegram",
    description:
      "Чат в браузере в стиле Telegram: сообщения через GREEN-API, статусы доставки, AI-резюме переписки и демо-режим без регистрации. Серверный прокси с белым списком адресов, статическая версия на GitHub Pages. 24 теста и CI на каждый коммит.",
    tags: ["React 19", "Next.js", "TypeScript", "GREEN-API", "GitHub Pages"],
    liveUrl: "https://hakkee94.github.io/telegram-chat/",
    githubUrl: "https://github.com/Hakkee94/telegram-chat",
  },
  {
    title: "rag-chat — RAG-чат",
    description:
      "Полный RAG-конвейер своими руками, без LangChain и готовых векторных БД: чанкование с перекрытием, эмбеддинги, векторный поиск, стриминг ответов со ссылками на источники. 54 теста и CI на каждый коммит.",
    tags: ["Next.js 16", "React 19", "TypeScript", "RAG", "SSE"],
    liveUrl: "https://hakkee94.github.io/portfolio-new/demo.mp4",
    githubUrl: "https://github.com/Hakkee94/rag-chat",
  },
  {
    title: "rag-mcp — MCP-сервер",
    description:
      "База знаний rag-chat как инструмент для MCP-клиентов (Claude Desktop, ZCode). Подключён к ZCode и используется в реальной работе.",
    tags: ["TypeScript", "MCP", "Ollama"],
    liveUrl: "https://github.com/Hakkee94/rag-mcp",
    githubUrl: "https://github.com/Hakkee94/rag-mcp",
  },
  {
    title: "rag-agent — Python-агент",
    description:
      "Python-агент с вызовом инструментов над той же базой знаний: цикл агента на OpenAI-совместимом API, FastAPI со SSE, LLMOps-слой — кэш эмбеддингов, структурные логи, retrieval-eval. 91 тест.",
    tags: ["Python 3.12", "FastAPI", "Agents", "LLMOps"],
    liveUrl: "https://github.com/Hakkee94/rag-agent",
    githubUrl: "https://github.com/Hakkee94/rag-agent",
  },
  {
    title: "AI Flashcards — карточки из конспекта",
    description:
      "Вставляешь конспект — модель составляет флеш-карточки «вопрос → ответ». Дальше занятие: переворот карточки, оценки с клавиатуры, итоги и повтор только сложного. Надёжный разбор ответа модели, понятные ошибки, светлая и тёмная тема. 11 тестов и CI на каждый коммит.",
    tags: ["Next.js 16", "React 19", "TypeScript", "Ollama", "Tailwind 4"],
    liveUrl: "https://github.com/Hakkee94/ai-flashcards",
    githubUrl: "https://github.com/Hakkee94/ai-flashcards",
  },
  {
    title: "LUXEHOME",
    description:
      "Учебный адаптивный сайт мебельного бренда с каталогом, подборкой товаров и современным премиальным интерфейсом.",
    tags: ["React", "JavaScript", "CSS"],
    liveUrl: "https://hakkee94.github.io/luxehome/",
    githubUrl: "https://github.com/Hakkee94/luxehome",
  },
  {
    title: "SaaS Dashboard",
    description:
      "Учебный интерфейс SaaS-приложения для управления задачами и продуктивностью с dashboard, аналитикой и несколькими страницами.",
    tags: ["React", "TypeScript", "React Router"],
    liveUrl: "https://hakkee94.github.io/saas-dashboard/",
    githubUrl: "https://github.com/Hakkee94/saas-dashboard",
  },
];

const markets = [
  "Перу",
  "Кот-д’Ивуар",
  "Боливия",
  "Венесуэла",
  "Пакистан",
  "Сенегал",
  "Гана",
  "Намибия",
  "Эфиопия",
  "Азербайджан",
  "Гватемала",
];

const commercialTasks = [
  "Верстка и обновление веб-страниц",
  "HTML/CSS и адаптивная верстка",
  "Доработка и улучшение существующих страниц",
  "Работа с локализованным контентом",
  "SEO: meta-теги и микроразметка",
  "Подключение и работа с веб-аналитикой",
  "Работа с трекинговыми и Adjust-ссылками",
];

const skills = [
  {
    icon: Code2,
    title: "Основной стек",
    items: ["HTML", "CSS", "JavaScript", "React", "TypeScript"],
  },
  {
    icon: Wrench,
    title: "Инструменты",
    items: ["Git", "GitHub", "Vite"],
  },
  {
    icon: Eye,
    title: "Веб-страницы",
    items: ["Адаптивная верстка", "SEO", "Веб-аналитика"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="dark min-h-screen overflow-x-hidden bg-[#0a0a0f] text-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Nav */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || mobileMenuOpen ? "bg-[#0a0a0f]/95 backdrop-blur-xl border-b border-white/5" : ""
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("top");
            }}
            aria-label="Перейти к началу страницы"
            className="group inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.02] px-3.5 py-1.5 text-white/80 hover:text-white hover:border-white/[0.14] hover:bg-white/[0.04] transition-all duration-300 cursor-pointer"
            style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.08em" }}
          >
            <span className="leading-none">DA</span>
          </a>
          <div className="hidden lg:flex items-center gap-8">
            {[
              ["Коммерческий опыт", "commercial"],
              ["Pet-проекты", "projects"],
              ["Навыки", "skills"],
              ["Контакты", "contacts"],
            ].map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(id);
                }}
                className="text-white/50 hover:text-white transition-colors cursor-pointer"
                style={{ fontSize: 14 }}
              >
                {label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#contacts"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("contacts");
              }}
              className="hidden sm:inline-flex px-5 py-2 rounded-full bg-white text-[#0a0a0f] hover:bg-white/90 transition-colors cursor-pointer"
              style={{ fontSize: 14, fontWeight: 500 }}
            >
              Связаться
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="lg:hidden inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 hover:bg-white/[0.06] hover:text-white transition-colors"
              aria-label={mobileMenuOpen ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div id="mobile-navigation" className="lg:hidden border-t border-white/[0.06] px-6 py-4">
            <div className="max-w-6xl mx-auto flex flex-col gap-1">
              {[
                ["Коммерческий опыт", "commercial"],
                ["Pet-проекты", "projects"],
                ["Навыки", "skills"],
                ["Контакты", "contacts"],
              ].map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(id);
                  }}
                  className="rounded-xl px-4 py-3 text-sm text-white/60 hover:bg-white/[0.05] hover:text-white transition-colors"
                >
                  {label}
                </a>
              ))}
              <a
                href="#contacts"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("contacts");
                }}
                className="sm:hidden mt-2 inline-flex justify-center rounded-full bg-white px-5 py-3 text-sm font-medium text-[#0a0a0f]"
              >
                Связаться
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="top" className="min-h-screen flex items-center justify-center relative overflow-hidden py-24 lg:py-32">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-purple-500/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-500/8 blur-[100px]" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-4xl mx-auto px-6 text-center relative z-10"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-white/60" style={{ fontSize: 13 }}>Открыт к предложениям</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mb-3 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent"
            style={{ fontSize: "clamp(40px, 7vw, 72px)", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.03em" }}
          >
            Давид Агасян
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-white/70 mb-6"
            style={{ fontSize: "clamp(17px, 2.5vw, 22px)", fontWeight: 500, letterSpacing: "-0.02em" }}
          >
            Frontend-разработчик
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="text-white/55 mb-8 max-w-2xl mx-auto space-y-3"
            style={{ fontSize: "clamp(15px, 1.9vw, 17px)", lineHeight: 1.65 }}
          >
            <p>
              Верстаю, поддерживаю и улучшаю веб-страницы. Работал с локальными страницами международного продукта Yango для 11 стран.
            </p>
            <p>
              Развиваюсь в React и TypeScript, закрепляя навыки в самостоятельных pet-проектах.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="mb-10 flex flex-wrap justify-center gap-2">
            {["HTML", "CSS", "JavaScript", "React", "TypeScript"].map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-white/55"
              >
                {technology}
              </span>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center">
            <a
              href="#contacts"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("contacts");
              }}
              className="px-7 py-3.5 rounded-full bg-white text-[#0a0a0f] hover:bg-white/90 hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(255,255,255,0.15)] active:translate-y-0 transition-all duration-300 flex items-center gap-2 cursor-pointer"
              style={{ fontSize: 15, fontWeight: 500 }}
            >
              Связаться <Send className="w-4 h-4" />
            </a>
            <a
              href="#commercial"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("commercial");
              }}
              className="px-7 py-3.5 rounded-full border border-white/15 text-white/80 hover:bg-white/5 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center gap-2 cursor-pointer"
              style={{ fontSize: 15, fontWeight: 500 }}
            >
              Посмотреть опыт <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-16">
            <a
              href="#commercial"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("commercial");
              }}
              className="text-white/20 hover:text-white/40 transition-colors cursor-pointer"
              aria-label="Прокрутить к коммерческому опыту"
            >
              <ChevronDown className="w-6 h-6 animate-bounce" />
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Commercial experience */}
      <section id="commercial" className="scroll-mt-16 py-16 lg:py-20 relative">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-white/40 mb-3" style={{ fontSize: 13, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Коммерческий опыт
            </motion.p>
            <motion.h2 variants={fadeUp} className="mb-8 max-w-2xl" style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.02em" }}>
              <span className="text-white">Yango — локальные страницы</span>{" "}
              <span className="text-white/40">для 11 стран</span>
            </motion.h2>

            <motion.article
              variants={fadeUp}
              className="relative overflow-hidden rounded-3xl border border-white/[0.12] bg-gradient-to-br from-white/[0.07] to-white/[0.025] p-6 sm:p-8 lg:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.3)]"
            >
              <div className="absolute -right-24 -top-24 size-64 rounded-full bg-purple-500/10 blur-[90px]" />
              <div className="relative">
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.06]">
                      <Briefcase className="size-5 text-white/65" />
                    </div>
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <h3 className="text-2xl font-semibold text-white/95">Yango</h3>
                        <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300/80">
                          Коммерческий опыт
                        </span>
                      </div>
                      <p className="text-sm text-white/45">
                        Frontend / веб-разработка и поддержка локальных страниц
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://yango.com/en_pe/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-white/85 hover:border-white/25 hover:bg-white/10 transition-all"
                  >
                    Пример страницы
                    <ExternalLink className="size-4 opacity-70" />
                  </a>
                </div>

                <p className="mb-8 max-w-3xl text-base leading-7 text-white/65">
                  Верстал, поддерживал и улучшал локальные страницы Yango для 11 стран.
                </p>

                <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                  <div>
                    <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.08em] text-white/45">Задачи</h4>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {commercialTasks.map((task) => (
                        <li key={task} className="flex items-start gap-2.5 text-sm leading-6 text-white/55">
                          <Check className="mt-1 size-4 shrink-0 text-emerald-300/60" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.08em] text-white/45">
                      <Globe2 className="size-4" />
                      11 стран
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {markets.map((market) => (
                        <span key={market} className="rounded-full border border-white/[0.07] bg-white/[0.04] px-3 py-1.5 text-xs text-white/50">
                          {market}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          </motion.div>
        </div>
      </section>

      {/* Pet projects */}
      <section id="projects" className="scroll-mt-16 py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-white/40 mb-3" style={{ fontSize: 13, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Самостоятельная практика
            </motion.p>
            <motion.h2 variants={fadeUp} className="mb-8" style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.02em" }}>
              <span className="text-white">Pet-проекты</span>{" "}
              <span className="text-white/40">для развития навыков</span>
            </motion.h2>

            <div className="grid gap-6 md:grid-cols-2">
              {petProjects.map((project) => (
                <motion.article
                  key={project.title}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="group flex h-full flex-col rounded-2xl border border-white/[0.06] bg-white/[0.03] p-6 sm:p-8 hover:border-white/12 hover:bg-white/[0.045] transition-colors"
                >
                  <div className="mb-5 flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-semibold text-white/90">{project.title}</h3>
                    <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/45">
                      Pet-проект
                    </span>
                  </div>
                  <p className="mb-6 flex-1 text-sm leading-7 text-white/50">
                    {project.description}
                  </p>
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/50">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#0a0a0f] hover:bg-white/90 transition-colors"
                    >
                      Live Demo
                      <ExternalLink className="size-4" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white/75 hover:border-white/25 hover:bg-white/[0.08] transition-all"
                    >
                      <Github className="size-4" />
                      GitHub
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="scroll-mt-16 py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-white/40 mb-3" style={{ fontSize: 13, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Навыки
            </motion.p>
            <motion.h2 variants={fadeUp} className="mb-8" style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.02em" }}>
              <span className="text-white">Технологии и направления,</span>{" "}
              <span className="text-white/40">с которыми работаю</span>
            </motion.h2>

            <div className="grid gap-6 md:grid-cols-3">
              {skills.map((skill) => (
                <motion.div
                  key={skill.title}
                  variants={fadeUp}
                  className="group rounded-2xl border border-white/[0.06] bg-white/[0.03] p-7 hover:border-white/10 hover:bg-white/[0.05] transition-all"
                >
                  <div className="mb-5 flex size-10 items-center justify-center rounded-xl bg-white/[0.06] group-hover:bg-white/10 transition-colors">
                    <skill.icon className="size-5 text-white/60" />
                  </div>
                  <h3 className="mb-4 text-[17px] font-semibold text-white/90">{skill.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <li key={item} className="rounded-full bg-white/[0.05] px-3 py-1.5 text-sm text-white/50">
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contacts */}
      <section id="contacts" className="scroll-mt-16 py-10 sm:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="text-center">
            <motion.p variants={fadeUp} className="mb-2 text-xs font-medium uppercase tracking-[0.1em] text-white/40 sm:mb-3 sm:text-[13px]">
              Контакты
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mx-auto mb-4 max-w-[300px] text-balance text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] sm:mb-8 sm:max-w-none sm:text-[clamp(28px,4vw,40px)] sm:leading-[1.2]"
            >
              <span className="text-white">Давайте</span>{" "}
              <span className="text-white/40">работать вместе</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mx-auto mb-6 max-w-[320px] text-sm leading-6 text-white/40 sm:mb-8 sm:max-w-md sm:text-base sm:leading-[1.6]"
            >
              Открыт к новым проектам и предложениям. Напишите — обсудим задачу.
            </motion.p>

            <motion.div variants={fadeUp} className="mx-auto flex w-full max-w-md flex-col gap-2.5 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
              {[
                { icon: Send, label: "Telegram", value: "@Dave994", href: "https://t.me/Dave994" },
                { icon: Mail, label: "Email", value: "agasyandavid94@gmail.com", href: "mailto:agasyandavid94@gmail.com" },
                { icon: Github, label: "GitHub", value: "github.com/Hakkee94", href: "https://github.com/Hakkee94" },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex w-full min-w-0 items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.06] sm:w-auto sm:gap-3 sm:rounded-2xl sm:px-6 sm:py-4"
                >
                  <c.icon className="size-4 shrink-0 text-white/50 transition-colors group-hover:text-white/70 sm:size-5" />
                  <div className="min-w-0 flex-1 text-left">
                    <div className="text-sm font-medium text-white/75 transition-colors group-hover:text-white/90 sm:text-[15px]">
                      {c.label}
                    </div>
                    <div className="break-all text-[11px] leading-4 text-white/45 transition-colors group-hover:text-white/60 sm:text-xs">
                      {c.value}
                    </div>
                  </div>
                </a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-5 sm:py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-1.5 px-4 sm:flex-row sm:gap-4 sm:px-6">
          <span className="text-[11px] text-white/25 sm:text-[13px]">
            &copy; 2026 Давид Агасян
          </span>
          <span className="text-[11px] text-white/25 sm:text-[13px]">
            Сделано с вниманием к деталям
          </span>
        </div>
      </footer>
    </div>
  );
}
