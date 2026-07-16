import React, { useState, useEffect } from 'react';
import {
  Menu, X, Search, UserPlus, Clock, MapPin, Award,
  Shield, TrendingUp, ArrowLeft, Send, CheckCircle, Mail, User,
  Loader2, Handshake, FileText, Sparkles
} from 'lucide-react';
import { supabase } from './supabaseClient';

const AVAILABILITY_OPTIONS = ['Tiempo completo', 'Tiempo parcial', 'Consultoría', 'Por proyecto'];

const AVATAR_STYLES = [
  { bg: 'bg-amber-100', text: 'text-amber-700' },
  { bg: 'bg-blue-100', text: 'text-blue-700' },
  { bg: 'bg-emerald-100', text: 'text-emerald-700' },
  { bg: 'bg-purple-100', text: 'text-purple-700' },
  { bg: 'bg-rose-100', text: 'text-rose-700' },
];

function avatarStyleFor(name) {
  const idx = name.charCodeAt(0) % AVATAR_STYLES.length;
  return AVATAR_STYLES[idx];
}

function initialsFor(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

function ExperienceDial({ years }) {
  const size = 60;
  const stroke = 5;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(years / 40, 1);
  const offset = circumference * (1 - pct);
  return (
    <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="#e2e8f0" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke="#f59e0b" strokeWidth={stroke} fill="none"
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center leading-none">
        <span className="text-xs font-bold text-slate-900">{years}</span>
        <span className="text-xs text-slate-500">años</span>
      </div>
    </div>
  );
}

function Logo({ light }) {
  return (
    <span className={`font-bold text-xl ${light ? 'text-white' : 'text-slate-900'}`}>
      Sesenten<span className="text-amber-400">ials</span>
    </span>
  );
}

function Header({ view, setView }) {
  const [open, setOpen] = useState(false);
  const links = [
    { id: 'home', label: 'Inicio' },
    { id: 'create', label: 'Crear perfil' },
    { id: 'search', label: 'Buscar talento' },
  ];
  return (
    <header className="bg-slate-900 sticky top-0 z-30">
      <div className="max-w-5xl mx-auto px-5 py-4 flex items-center justify-between">
        <button onClick={() => { setView('home'); setOpen(false); }}>
          <Logo light />
        </button>
        <button onClick={() => setOpen(!open)} className="text-white md:hidden" aria-label="Menú">
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
        <nav className="hidden md:flex gap-6">
          {links.map(l => (
            <button
              key={l.id}
              onClick={() => setView(l.id)}
              className={`text-sm font-semibold ${view === l.id ? 'text-amber-400' : 'text-slate-300 hover:text-white'}`}
            >
              {l.label}
            </button>
          ))}
        </nav>
      </div>
      {open && (
        <nav className="md:hidden bg-slate-900 border-t border-slate-700 px-5 py-3 flex flex-col gap-3">
          {links.map(l => (
            <button
              key={l.id}
              onClick={() => { setView(l.id); setOpen(false); }}
              className={`text-left text-sm font-semibold py-1 ${view === l.id ? 'text-amber-400' : 'text-slate-300'}`}
            >
              {l.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}

function Home({ setView }) {
  const steps = [
    { icon: UserPlus, title: 'Crea tu perfil', desc: 'Registra tu experiencia, habilidades e industrias donde has trabajado.', color: 'bg-amber-100 text-amber-700' },
    { icon: FileText, title: 'Detalla tu trayectoria', desc: 'Agrega tu historial laboral, especialidades y disponibilidad.', color: 'bg-blue-100 text-blue-700' },
    { icon: Search, title: 'Sé descubierto', desc: 'Las empresas buscan y filtran profesionales según sus necesidades.', color: 'bg-emerald-100 text-emerald-700' },
    { icon: Handshake, title: 'Conecta', desc: 'Las empresas te contactan directamente para proyectos y consultorías.', color: 'bg-purple-100 text-purple-700' },
  ];
  const why = [
    { icon: Award, title: 'Décadas de experiencia', desc: 'Profesionales con 20, 30 o más años en sus industrias.' },
    { icon: TrendingUp, title: 'Conocimiento probado', desc: 'Trayectorias reales con resultados medibles y reconocidos.' },
    { icon: Clock, title: 'Flexibilidad total', desc: 'Tiempo completo, parcial, consultoría o por proyecto.' },
    { icon: Shield, title: 'Confianza y compromiso', desc: 'Profesionales maduros con ética de trabajo excepcional.' },
  ];
  return (
    <div>
      <section className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-800" />
        <div className="relative max-w-3xl mx-auto px-5 pt-10 pb-16">
          <span className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm font-semibold px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            Conectando experiencia con oportunidad
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
            La experiencia<br /><span className="text-amber-400">nunca se jubila</span>
          </h1>
          <p className="text-slate-300 text-lg mb-8 max-w-xl">
            Conectamos profesionales con décadas de experiencia con empresas que valoran el conocimiento, la trayectoria y la sabiduría.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setView('create')}
              className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-6 py-4 rounded-xl transition"
            >
              <UserPlus size={20} /> Soy profesional
            </button>
            <button
              onClick={() => setView('search')}
              className="flex items-center justify-center gap-2 border border-slate-600 hover:border-slate-400 text-white font-bold px-6 py-4 rounded-xl transition"
            >
              <Search size={20} /> Busco talento
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-5 py-14">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-2 text-center">¿Cómo funciona?</h2>
        <p className="text-slate-500 text-center mb-10">Un proceso simple para conectar talento senior con oportunidades reales</p>
        <div className="grid sm:grid-cols-2 gap-5">
          {steps.map((s, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-2xl p-6">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${s.color}`}>
                <s.icon size={22} />
              </div>
              <p className="text-amber-600 text-xs font-bold mb-1">PASO {i + 1}</p>
              <h3 className="font-bold text-slate-900 text-lg mb-1">{s.title}</h3>
              <p className="text-slate-500 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-14">
        <div className="max-w-3xl mx-auto px-5">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2 text-center">¿Por qué contratar talento senior?</h2>
          <p className="text-slate-500 text-center mb-10">La experiencia es un activo invaluable que transforma organizaciones</p>
          <div className="grid sm:grid-cols-2 gap-5">
            {why.map((w, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-slate-200">
                <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                  <w.icon size={20} />
                </div>
                <h3 className="font-bold text-slate-900 mb-1">{w.title}</h3>
                <p className="text-slate-500 text-sm">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function TagInput({ value, onChange, placeholder }) {
  const [text, setText] = useState('');
  function addTag() {
    const t = text.trim();
    if (t && !value.includes(t)) onChange([...value, t]);
    setText('');
  }
  return (
    <div>
      <div className="flex gap-2">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }}
          placeholder={placeholder}
          className="flex-1 border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
        <button type="button" onClick={addTag} className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-semibold text-slate-700">
          Agregar
        </button>
      </div>
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {value.map((t, i) => (
            <span key={i} className="flex items-center gap-1.5 bg-slate-100 text-slate-700 text-sm px-3 py-1.5 rounded-full">
              {t}
              <button type="button" onClick={() => onChange(value.filter((_, idx) => idx !== i))} className="text-slate-400 hover:text-slate-700">
                <X size={13} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function CreateProfileForm({ onCreated }) {
  const [form, setForm] = useState({
    name: '', title: '', bio: '', location: '', years_experience: '', availability: AVAILABILITY_OPTIONS[0],
  });
  const [skills, setSkills] = useState([]);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [saveError, setSaveError] = useState('');

  function update(field, val) {
    setForm(f => ({ ...f, [field]: val }));
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Ingresa tu nombre completo';
    if (!form.title.trim()) e.title = 'Ingresa tu título profesional';
    if (!form.bio.trim()) e.bio = 'Cuéntanos sobre tu experiencia';
    if (!form.years_experience || Number(form.years_experience) <= 0) e.years_experience = 'Ingresa tus años de experiencia';
    if (skills.length === 0) e.skills = 'Agrega al menos una habilidad';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    setSaving(true);
    setSaveError('');
    const profile = {
      name: form.name.trim(),
      title: form.title.trim(),
      bio: form.bio.trim(),
      skills,
      location: form.location.trim() || 'No especificada',
      years_experience: Number(form.years_experience),
      availability: form.availability,
    };
    const ok = await onCreated(profile);
    setSaving(false);
    if (ok) {
      setDone(true);
    } else {
      setSaveError('No pudimos guardar tu perfil. Intenta de nuevo en unos segundos.');
    }
  }

  if (done) {
    return (
      <div className="max-w-lg mx-auto px-5 py-16 text-center">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle size={32} />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 mb-2">¡Perfil creado!</h2>
        <p className="text-slate-500 mb-6">Tu perfil ya está visible para las empresas que buscan talento senior.</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-5 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Crea tu perfil profesional</h1>
      <p className="text-slate-500 mb-8">Comparte tu experiencia y haz que las empresas te encuentren</p>

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <h2 className="font-bold text-slate-900 text-lg">Datos personales</h2>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Nombre completo *</label>
          <input
            value={form.name} onChange={e => update('name', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Título profesional *</label>
          <input
            value={form.title} onChange={e => update('title', e.target.value)}
            placeholder="Ej: Director de Finanzas"
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Cuéntanos sobre tu experiencia *</label>
          <textarea
            value={form.bio} onChange={e => update('bio', e.target.value)} rows={4}
            placeholder="Describe tu trayectoria, logros y en qué puedes aportar a una empresa"
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          {errors.bio && <p className="text-red-500 text-xs mt-1">{errors.bio}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Habilidades e industrias *</label>
          <TagInput value={skills} onChange={setSkills} placeholder="Ej: Finanzas corporativas" />
          {errors.skills && <p className="text-red-500 text-xs mt-1">{errors.skills}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Años de experiencia *</label>
            <input
              type="number" min="1" value={form.years_experience}
              onChange={e => update('years_experience', e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            {errors.years_experience && <p className="text-red-500 text-xs mt-1">{errors.years_experience}</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Ubicación</label>
            <input
              value={form.location} onChange={e => update('location', e.target.value)}
              placeholder="Ciudad, País"
              className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Disponibilidad</label>
          <select
            value={form.availability} onChange={e => update('availability', e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
          >
            {AVAILABILITY_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>

        {saveError && <p className="text-red-500 text-sm">{saveError}</p>}

        <button
          type="submit" disabled={saving}
          className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-900 font-bold px-6 py-3.5 rounded-xl transition"
        >
          {saving ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
          {saving ? 'Guardando...' : 'Publicar mi perfil'}
        </button>
      </form>
    </div>
  );
}

function ProfileCard({ p, onSelect }) {
  const style = avatarStyleFor(p.name);
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-amber-300 transition">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-start gap-3">
          <div className={`w-14 h-14 rounded-xl flex items-center justify-center font-bold ${style.bg} ${style.text}`}>
            {initialsFor(p.name)}
          </div>
          <div>
            <h3 className="font-bold text-slate-900">{p.name}</h3>
            <p className="text-slate-500 text-sm">{p.title}</p>
          </div>
        </div>
        <ExperienceDial years={p.years_experience} />
      </div>
      <p className="text-slate-600 text-sm mb-3 line-clamp-2">{p.bio}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {p.skills.slice(0, 3).map((s, i) => (
          <span key={i} className="bg-slate-100 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-full">{s}</span>
        ))}
        {p.skills.length > 3 && (
          <span className="bg-slate-100 text-slate-500 text-xs font-medium px-2.5 py-1 rounded-full">+{p.skills.length - 3}</span>
        )}
      </div>
      <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
        <span className="flex items-center gap-1"><MapPin size={13} /> {p.location}</span>
        <span className="flex items-center gap-1"><Clock size={13} /> {p.availability}</span>
      </div>
      <button
        onClick={() => onSelect(p.id)}
        className="w-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold py-2.5 rounded-lg transition"
      >
        Ver perfil completo
      </button>
    </div>
  );
}

function SearchTalent({ professionals, loading, onSelect }) {
  const [query, setQuery] = useState('');
  const [availability, setAvailability] = useState('Toda disponibilidad');

  const filtered = professionals.filter(p => {
    const q = query.toLowerCase();
    const matchesQuery = !q || p.name.toLowerCase().includes(q) || p.title.toLowerCase().includes(q) ||
      p.skills.some(s => s.toLowerCase().includes(q));
    const matchesAvail = availability === 'Toda disponibilidad' || p.availability === availability;
    return matchesQuery && matchesAvail;
  });

  return (
    <div className="max-w-3xl mx-auto px-5 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Encuentra talento senior</h1>
      <p className="text-slate-500 mb-6">Profesionales con décadas de experiencia listos para aportar a tu empresa</p>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6 space-y-3">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Buscar por nombre, habilidad, industria"
            className="w-full border border-slate-200 bg-slate-50 rounded-lg pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>
        <select
          value={availability} onChange={e => setAvailability(e.target.value)}
          className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          <option>Toda disponibilidad</option>
          {AVAILABILITY_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-16 text-slate-400"><Loader2 className="animate-spin" size={28} /></div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-slate-500">No encontramos profesionales con esos filtros.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(p => <ProfileCard key={p.id} p={p} onSelect={onSelect} />)}
        </div>
      )}
    </div>
  );
}

function ContactModal({ professional, onClose, onSend }) {
  const [form, setForm] = useState({ from_name: '', from_email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.from_name.trim() || !form.from_email.trim() || !form.message.trim()) return;
    setSending(true);
    setSendError('');
    const ok = await onSend({
      profile_id: professional.id,
      profile_name: professional.name,
      ...form,
    });
    setSending(false);
    if (ok) {
      setSent(true);
    } else {
      setSendError('No pudimos enviar tu mensaje. Intenta de nuevo.');
    }
  }

  return (
    <div className="fixed inset-0 bg-slate-900/60 flex items-end sm:items-center justify-center z-50 p-0 sm:p-5">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-md max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {sent ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={28} />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-1">Mensaje enviado</h3>
              <p className="text-slate-500 text-sm mb-6">{professional.name.split(' ')[0]} recibirá tu solicitud de contacto.</p>
              <button onClick={onClose} className="w-full bg-slate-900 text-white font-semibold py-3 rounded-xl">Cerrar</button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-bold text-slate-900 text-lg">Contactar a {professional.name.split(' ')[0]}</h3>
                <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={22} /></button>
              </div>
              <p className="text-slate-500 text-sm mb-5">Cuéntale sobre el proyecto o la oportunidad</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tu nombre</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      value={form.from_name} onChange={e => setForm(f => ({ ...f, from_name: e.target.value }))}
                      className="w-full border border-slate-300 rounded-lg pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tu correo</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email" value={form.from_email} onChange={e => setForm(f => ({ ...f, from_email: e.target.value }))}
                      className="w-full border border-slate-300 rounded-lg pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Mensaje</label>
                  <textarea
                    rows={4} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    placeholder="Describe brevemente el proyecto o la posición"
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                {sendError && <p className="text-red-500 text-sm">{sendError}</p>}
                <button
                  type="submit" disabled={sending}
                  className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-900 font-bold py-3 rounded-xl"
                >
                  {sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                  {sending ? 'Enviando...' : 'Enviar mensaje'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ProfileDetail({ professional, onBack, onSend }) {
  const [showContact, setShowContact] = useState(false);
  const style = avatarStyleFor(professional.name);
  return (
    <div className="max-w-2xl mx-auto px-5 py-8">
      <button onClick={onBack} className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 text-sm font-semibold mb-6">
        <ArrowLeft size={16} /> Volver a la búsqueda
      </button>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-6">
          <div className={`w-20 h-20 rounded-2xl flex items-center justify-center font-bold text-2xl shrink-0 ${style.bg} ${style.text}`}>
            {initialsFor(professional.name)}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold text-slate-900">{professional.name}</h1>
            <p className="text-slate-500">{professional.title}</p>
            <div className="flex flex-wrap gap-3 mt-2 text-xs text-slate-500">
              <span className="flex items-center gap-1"><MapPin size={13} /> {professional.location}</span>
              <span className="flex items-center gap-1"><Clock size={13} /> {professional.availability}</span>
            </div>
          </div>
          <ExperienceDial years={professional.years_experience} />
        </div>

        <h2 className="font-bold text-slate-900 mb-2">Sobre esta trayectoria</h2>
        <p className="text-slate-600 text-sm mb-6 leading-relaxed">{professional.bio}</p>

        <h2 className="font-bold text-slate-900 mb-2">Habilidades e industrias</h2>
        <div className="flex flex-wrap gap-2 mb-8">
          {professional.skills.map((s, i) => (
            <span key={i} className="bg-slate-100 text-slate-600 text-xs font-medium px-3 py-1.5 rounded-full">{s}</span>
          ))}
        </div>

        <button
          onClick={() => setShowContact(true)}
          className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold py-3.5 rounded-xl"
        >
          <Handshake size={18} /> Contactar
        </button>
      </div>

      {showContact && (
        <ContactModal professional={professional} onClose={() => setShowContact(false)} onSend={onSend} />
      )}
    </div>
  );
}

function Footer({ setView }) {
  return (
    <footer className="bg-slate-900 text-slate-400 py-10 mt-10">
      <div className="max-w-3xl mx-auto px-5">
        <Logo light />
        <p className="text-sm mt-3 mb-6 max-w-sm">La plataforma que conecta la experiencia de toda una vida con las empresas que la valoran.</p>
        <div className="grid grid-cols-2 gap-6 text-sm">
          <div>
            <p className="text-white font-bold mb-2 text-xs tracking-wide">PROFESIONALES</p>
            <button onClick={() => setView('create')} className="hover:text-white">Crear perfil</button>
          </div>
          <div>
            <p className="text-white font-bold mb-2 text-xs tracking-wide">EMPRESAS</p>
            <button onClick={() => setView('search')} className="hover:text-white">Buscar talento</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [view, setView] = useState('home');
  const [professionals, setProfessionals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => { loadProfessionals(); }, []);

  async function loadProfessionals() {
    setLoading(true);
    const { data, error } = await supabase
      .from('professionals')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error cargando perfiles:', error.message);
      setProfessionals([]);
    } else {
      setProfessionals(data || []);
    }
    setLoading(false);
  }

  async function addProfessional(profile) {
    const { data, error } = await supabase
      .from('professionals')
      .insert(profile)
      .select()
      .single();

    if (error) {
      console.error('Error creando perfil:', error.message);
      return false;
    }
    setProfessionals(prev => [data, ...prev]);
    return true;
  }

  async function saveContact(contact) {
    const { error } = await supabase.from('contacts').insert(contact);
    if (error) {
      console.error('Error guardando mensaje de contacto:', error.message);
      return false;
    }
    return true;
  }

  function goToView(v) {
    setView(v);
    window.scrollTo(0, 0);
  }

  function selectProfile(id) {
    setSelectedId(id);
    setView('detail');
    window.scrollTo(0, 0);
  }

  const selected = professionals.find(p => p.id === selectedId);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header view={view} setView={goToView} />
      <main className="flex-1">
        {view === 'home' && <Home setView={goToView} />}
        {view === 'create' && <CreateProfileForm onCreated={addProfessional} />}
        {view === 'search' && <SearchTalent professionals={professionals} loading={loading} onSelect={selectProfile} />}
        {view === 'detail' && selected && (
          <ProfileDetail professional={selected} onBack={() => goToView('search')} onSend={saveContact} />
        )}
      </main>
      <Footer setView={goToView} />
    </div>
  );
}
