'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Car,
  Send,
  List,
  Phone,
  CheckCircle,
  BarChart3,
  MapPin,
  Settings,
  RefreshCw,
  Zap,
  Shield,
  Clock,
  DollarSign,
  Users,
  Menu,
  X,
  MessageCircle,
  User,
  ChevronRight,
  Star,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass py-4' : 'py-6'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
            <Car className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold gradient-text">Тезкор Такси</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-gray-300 hover:text-white transition-colors">Хусусиятлар</a>
          <a href="#how" className="text-gray-300 hover:text-white transition-colors">Қандай ишлайди</a>
          <a href="#advantages" className="text-gray-300 hover:text-white transition-colors">Афзалликлар</a>
          <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Алоқа</a>
          <a href="https://t.me/TezkorTaxi_robot" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold hover:opacity-90 transition-all glow-purple">
            Telegram бот
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
              <a href="#features" onClick={() => setIsOpen(false)} className="text-lg text-gray-300 hover:text-white">Хусусиятлар</a>
              <a href="#how" onClick={() => setIsOpen(false)} className="text-lg text-gray-300 hover:text-white">Қандай ишлайди</a>
              <a href="#advantages" onClick={() => setIsOpen(false)} className="text-lg text-gray-300 hover:text-white">Афзалликлар</a>
              <a href="#contact" onClick={() => setIsOpen(false)} className="text-lg text-gray-300 hover:text-white">Алоқа</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-600/10 to-cyan-600/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-sm text-gray-300">24/7 хизмат</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              🚕 Тезкор ва ишончли
              <span className="gradient-text block">такси хизмати</span>
            </h1>

            <p className="text-xl text-gray-400 mb-10 max-w-lg">
              Йўловчи ва ҳайдовчилар учун энг қулай Telegram Mini App
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://t.me/TezkorTaxi_robot" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold text-lg hover:opacity-90 transition-all glow-purple flex items-center justify-center gap-2">
                <MessageCircle className="w-6 h-6" />
                Telegram бот
              </a>
              <a href="https://t.me/id_uzzz" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-2xl glass text-white font-semibold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                <User className="w-6 h-6" />
                Admin bilan bog'lanish
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              <div className="w-full max-w-md mx-auto">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-[3rem] blur-2xl opacity-50" />
                  <div className="relative glass rounded-[3rem] p-4 glow-purple">
                    <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden aspect-[9/19]">
                      <div className="h-full flex flex-col p-6">
                        <div className="flex justify-center mb-8">
                          <div className="w-32 h-6 bg-slate-800 rounded-full" />
                        </div>
                        <div className="flex-1 flex flex-col items-center justify-center gap-6">
                          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                            <Car className="w-10 h-10 text-white" />
                          </div>
                          <div className="text-center">
                            <h3 className="text-2xl font-bold mb-2">Тезкор Такси</h3>
                            <p className="text-gray-400">Буюртма бериш</p>
                          </div>
                          <div className="w-full space-y-3">
                            <div className="h-12 bg-slate-800 rounded-xl" />
                            <div className="h-12 bg-slate-800 rounded-xl" />
                            <button className="w-full h-14 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl font-semibold">
                              Ўрнатиш
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-8 -left-8 glass rounded-2xl p-4 glow-cyan"
            >
              <CheckCircle className="w-8 h-8 text-cyan-400" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-8 -right-8 glass rounded-2xl p-4 glow-purple"
            >
              <MapPin className="w-8 h-8 text-purple-400" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const passengerFeatures = [
    { icon: Car, title: "Янги буюртма бериш", desc: "Бир қўйиш буюртма беринг" },
    { icon: Send, title: "Почта юбориш", desc: "Почта ва жунатмаларни юборинг" },
    { icon: List, title: "Буюртмалар тарихи", desc: "Барча буюртмаларни кузатинг" },
    { icon: Phone, title: "Ҳайдовчи билан алоқа", desc: "Дарҳақиқат алоқа қилинг" },
    { icon: CheckCircle, title: "Буюртмани тасдиқлаш", desc: "Оson тасдиқ қилинг" },
  ];

  const driverFeatures = [
    { icon: CheckCircle, title: "Буюртма қабул қилиш", desc: "Қулай қабул қилинг" },
    { icon: BarChart3, title: "Статистика", desc: "Кўпчилик маълумотлар" },
    { icon: MapPin, title: "Йўналишлар", desc: "Лақатли манзиллар" },
    { icon: Settings, title: "Транспорт маълумотлари", desc: "Маълумотларни бошқаринг" },
    { icon: RefreshCw, title: "Буюртмани якунлаш", desc: "Тез якунланг" },
  ];

  const FeatureCard = ({ icon: Icon, title, desc }: any) => (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      className="glass rounded-2xl p-4 hover:bg-white/10 transition-all cursor-pointer"
    >
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center mb-3">
        <Icon className="w-5 h-5 text-purple-400" />
      </div>
      <h3 className="text-base font-bold mb-1">{title}</h3>
      <p className="text-sm text-gray-400">{desc}</p>
    </motion.div>
  );

  return (
    <section id="features" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Энг кўп қўлланадиган <span className="gradient-text">хусусиятлар</span></h2>
          <p className="text-lg text-gray-400">Йўловчилар ва ҳайдовчилар учун энг қулай функциялар</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <User className="w-6 h-6 text-purple-400" />
              <h3 className="text-xl font-bold">Йўловчилар учун</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {passengerFeatures.map((feature, i) => (
                <FeatureCard key={i} {...feature} />
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-6">
              <Car className="w-6 h-6 text-cyan-400" />
              <h3 className="text-xl font-bold">Ҳайдовчилар учун</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {driverFeatures.map((feature, i) => (
                <FeatureCard key={i} {...feature} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { num: 1, title: "/start босиш", desc: "Telegram ботни очиш" },
    { num: 2, title: "Рол танлаш", desc: "Йўловчи ёки ҳайдовчи" },
    { num: 3, title: "Маълумот киритиш", desc: "Шахсий маълумотлар" },
    { num: 4, title: "Буюртма бериш", desc: "Манзилни кўрсатиш" },
    { num: 5, title: "Ҳайдовчи қабул қилиши", desc: "Қабул қилинишини кузатиш" },
    { num: 6, title: "Манзилга етиб бориш", desc: "Сафарни якунлаш" },
  ];

  return (
    <section id="how" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Қандай <span className="gradient-text">ишлаydi</span>?</h2>
          <p className="text-lg text-gray-400">Бир неча қадамда буюртма беринг</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="glass rounded-2xl p-5 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-600 flex items-center justify-center text-2xl font-bold mb-4">
                  {step.num}
                </div>
                <h3 className="text-base font-bold mb-1">{step.title}</h3>
                <p className="text-sm text-gray-400">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Advantages = () => {
  const advantages = [
    { icon: Zap, title: "Тезкор хизмат", desc: "Бир дақиқада буюртма" },
    { icon: Shield, title: "Хавфсизлик", desc: "Барча ҳайдовчилар текширилган" },
    { icon: MapPin, title: "GPS кузатув", desc: "Реал вақтда кузатиш" },
    { icon: DollarSign, title: "Қулай нархлар", desc: "Бозор нархлари" },
    { icon: Clock, title: "24/7 хизмат", desc: "Ҳар дақиқада" },
    { icon: Users, title: "Ишончли ҳайдовчилар", desc: "Тажрибаги ҳайдовчилар" },
  ];

  return (
    <section id="advantages" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Нимага <span className="gradient-text">бизни танлашь?</span></h2>
          <p className="text-lg text-gray-400">Бизнинг афзалликларимиз</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {advantages.map((adv, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="glass rounded-2xl p-5 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center mx-auto mb-4">
                <adv.icon className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-base font-bold mb-1">{adv.title}</h3>
              <p className="text-sm text-gray-400">{adv.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Counter = ({ end, suffix }: { end: number; suffix: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / 2000, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end]);

  return (
    <span className="text-3xl md:text-4xl font-bold gradient-text">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const Stats = () => {
  const stats = [
    { number: 10000, suffix: "+", label: "фойдаланувчи" },
    { number: 5000, suffix: "+", label: "буюртма" },
    { number: 1000, suffix: "+", label: "ҳайдовчи" },
    { number: 99, suffix: "%", label: "мамнун мижозлар" },
  ];

  return (
    <section className="py-16 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-cyan-900/20" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <Counter end={stat.number} suffix={stat.suffix} />
              <p className="text-base text-gray-400 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    { name: "Алишер Ж.", role: "Йўловчи", text: "Жуда тез ва қулай! Ҳар дақиқда фойдаланaman.", rating: 5 },
    { name: "Бекзод С.", role: "Ҳайдовчи", text: "Кўп буюртма, қулай тўлов. Жуда яхши!", rating: 5 },
    { name: "Зеҳра А.", role: "Йўловчи", text: "Ишончли ҳайдовчилар, тез хизмат. Тавсия этаман!", rating: 5 },
  ];

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Мизожлар <span className="gradient-text">фикри</span></h2>
          <p className="text-lg text-gray-400">Бизнинг хизматларимиз ҳақида</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-5"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 mb-4 text-sm">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center font-bold text-lg">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: "Mini App ни қандай ишга тушириша оламан?", a: "Telegram да ботни очиб, /start босинг ва Mini App'ни очиш тугмасини босинг." },
    { q: "Ҳайдовчи бўлиш учун нima керак?", a: "Транспорт ҳужжатлари, шахсий маълумотлар ва рўйхатдан ўтиш керак." },
    { q: "Тўлов қандай амалга ошади?", a: "Нақд, карта ёки Telegram Wallet орқали тўлай оласиз." },
    { q: "Хизмат қанча вақт ишлайди?", a: "Биз 24/7 ҳар доим хизмат қилишамиз." },
  ];

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Савол - <span className="gradient-text">Жавоб</span></h2>
          <p className="text-lg text-gray-400">Энг кўп бериладиган саволлар</p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-5 py-4 flex items-center justify-between text-left"
              >
                <span className="font-semibold text-base">{faq.q}</span>
                {openIndex === i ? <ChevronUp className="w-5 h-5 text-purple-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                  >
                    <div className="px-5 pb-4 text-gray-400 text-sm">{faq.a}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section id="contact" className="py-20 relative">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-cyan-600/20" />
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-[2rem] p-8 md:p-12 text-center max-w-4xl mx-auto glow-purple"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ҳозироқ Тезкор Такси
            <span className="gradient-text block">Mini App'ни ишга туширинг!</span>
          </h2>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Бир дақиқада рўйхатдан ўтинг ва биринчи буюртманинггизни беринг
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://t.me/TezkorTaxi_robot" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold text-base hover:opacity-90 transition-all flex items-center justify-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Telegram бот
            </a>
            <a href="https://t.me/id_uzzz" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-xl bg-white/10 text-white font-semibold text-base hover:bg-white/20 transition-all flex items-center justify-center gap-2">
              <User className="w-5 h-5" />
              Admin bilan bog'lanish
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-8 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-6 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                <Car className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">Тезкор Такси</span>
            </div>
            <p className="text-gray-400 text-sm">Тезкор ва ишончли такси хизмати</p>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-sm">Боғланиш</h4>
            <ul className="space-y-1 text-gray-400 text-sm">
              <li><a href="https://t.me/TezkorTaxi_robot" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Telegram бот</a></li>
              <li><a href="https://t.me/id_uzzz" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Admin</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-sm">Маълумот</h4>
            <ul className="space-y-1 text-gray-400 text-sm">
              <li><a href="#features" className="hover:text-white transition-colors">Хусусиятлар</a></li>
              <li><a href="#how" className="hover:text-white transition-colors">Қандай ишлайди</a></li>
              <li><a href="#advantages" className="hover:text-white transition-colors">Афзалликлар</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-sm">Қўллаб-қувватлаш</h4>
            <ul className="space-y-1 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Ёрдам</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 text-center text-gray-400 text-sm">
          <p>© 2026 Тезкор Такси. Барча ҳуқуқлар ҳимояланган.</p>
        </div>
      </div>
    </footer>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Advantages />
      <Stats />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}
