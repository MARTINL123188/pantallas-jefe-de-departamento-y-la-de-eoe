import './eoedashboard.css'
import '../shared.css'
import { useState, useEffect } from 'react'
import {
  Home, Calendar, FolderOpen, FileText, CalendarDays,
  MessageSquare, User, LogOut, Menu, X, Clock3, Plus, ArrowRight, MapPin, Star
} from 'lucide-react'
import logoColegio from '../assets/LOGO_2.png'

const NAV_ITEMS = [
  { id: 'inicio',     icon: Home,          label: 'Inicio'       },
  { id: 'horarios',   icon: Calendar,      label: 'Horarios'     },
  { id: 'cursos',     icon: FolderOpen,    label: 'Cursos'       },
  { id: 'actas',      icon: FileText,      label: 'Actas'        },
  { id: 'calendario', icon: CalendarDays,  label: 'Calendario'   },
  { id: 'chat',       icon: MessageSquare, label: 'Chat General' },
  { id: 'perfil',     icon: User,          label: 'Perfil'       },
]

const ACTAS = [
  { nombre: 'Tomás García · 4°A',    tipo: 'Conducta',          fecha: '02/05' },
  { nombre: 'Valentina López · 3°B', tipo: 'Problema personal', fecha: '28/04' },
]

const EVENTOS = [
  { fecha: '02/05/2026',          titulo: 'Jornada docente — sin clases', aula: null,      tipo: 'purple' },
  { fecha: '06/05/2026 · 08:00', titulo: 'Entrega de TPs - Matemática',  aula: 'Aula 12', tipo: 'yellow' },
]

export default function EOEDashboard({ onLogout, username }) {
  const nombre = username || 'Sofía Ramírez'
  const [navActiva, setNavActiva] = useState('inicio')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [hora, setHora] = useState('')

  useEffect(() => {
    const tick = () => setHora(new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const fechaHoy = new Date().toLocaleDateString('es-AR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  }).replace(/^\w/, c => c.toUpperCase())

  return (
    <div className="sh-layout">

      {/* SIDEBAR */}
      <aside className={`sh-sidebar ${isSidebarOpen ? 'sh-sidebar--open' : ''}`}>
        <div className="sh-sidebar-header">
          <div className="sh-sidebar-logo">
            <img src={logoColegio} alt="Logo EEST N°1" />
          </div>
          <div className="sh-sidebar-school">
            <span className="sh-school-name">E.E.S.T. N°1</span>
            <span className="sh-school-sub">Manuel Belgrano</span>
            <span className="sh-school-sub">Tres de Febrero</span>
          </div>
          <button className="sh-hamburger" style={{ marginLeft: 'auto', color: 'rgba(255,255,255,0.5)' }} onClick={() => setIsSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="sh-nav">
          {NAV_ITEMS.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              className={`sh-nav-item ${navActiva === id ? 'sh-nav-item--active' : ''}`}
              onClick={() => { setNavActiva(id); setIsSidebarOpen(false); }}
            >
              <Icon size={17} />
              {label}
            </button>
          ))}
        </nav>

        <div className="sh-sidebar-footer">
          <div className="sh-footer-user">
            <div className="sh-user-avatar">{nombre[0].toUpperCase()}</div>
            <div className="sh-user-info">
              <span className="sh-user-name">{nombre}</span>
              <span className="sh-user-role">EOE</span>
            </div>
          </div>
          <button className="sh-logout" onClick={() => onLogout && onLogout()}>
            <LogOut size={13} /> Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className="sh-main">
        <div className="sh-mobile-topbar">
          <button className="sh-hamburger" onClick={() => setIsSidebarOpen(true)}>
            <Menu size={20} />
          </button>
          <div className="sh-topbar-brand">
            <img src={logoColegio} className="sh-topbar-logo" alt="logo" />
            <span className="sh-topbar-name">EEST N°1</span>
          </div>
          <div style={{ width: 32 }} />
        </div>

        <div className="sh-content">

          {/* HERO */}
          <div className="sh-hero">
            <div className="sh-hero-left">
              <p className="sh-hero-welcome">Bienvenida</p>
              <h1 className="sh-hero-name">{nombre}</h1>
              <p className="sh-hero-date"><Calendar size={13} /> {fechaHoy}</p>
              <div className="sh-hero-tags">
                <span className="sh-hero-tag">EOE</span>
                <span className="sh-hero-tag">Orientación Escolar · Ciclo 2025</span>
              </div>
            </div>
            <div className="sh-hero-right">
              <div className="sh-hero-clock">
                <Clock3 size={16} /> {hora}
              </div>
            </div>
          </div>

          {/* HEADER */}
          <div className="eoe-page-header">
            <div>
              <h1 className="eoe-page-title">Panel — EOE</h1>
              <p className="eoe-page-subtitle">Orientación Escolar · Ciclo 2025</p>
            </div>
            <button className="sh-btn-primary eoe-btn-nueva-acta">
              <Plus size={16} /> Nueva acta
            </button>
          </div>

          {/* ACCESOS RÁPIDOS */}
          <div className="eoe-accesos-grid">
            {[
              { icon: Calendar,      label: 'Horarios',     id: 'horarios' },
              { icon: FolderOpen,    label: 'Cursos',       id: 'cursos'   },
              { icon: FileText,      label: 'Actas EOE',    id: 'actas'    },
              { icon: MessageSquare, label: 'Chat General', id: 'chat'     },
            ].map(({ icon: Icon, label, id }) => (
              <button key={id} className="sh-card eoe-acceso-card" onClick={() => setNavActiva(id)}>
                <Icon size={22} color="var(--accent-blue)" />
                <span className="eoe-acceso-label">{label}</span>
                <ArrowRight size={14} color="var(--text-muted)" />
              </button>
            ))}
          </div>

          {/* ACTAS RECIENTES */}
          <div className="sh-card">
            <div className="eoe-card-header">
              <h2 className="sh-card-title" style={{ marginBottom: 0 }}>Actas recientes</h2>
              <a href="#" className="eoe-ver-todas">Ver todas &gt;</a>
            </div>
            {ACTAS.map((acta, i) => (
              <div key={i} className="eoe-acta-row">
                <div className="eoe-acta-icon">
                  <FileText size={16} color="var(--accent-blue)" />
                </div>
                <div className="eoe-acta-info">
                  <p className="eoe-acta-nombre">{acta.nombre}</p>
                  <p className="eoe-acta-tipo">{acta.tipo}</p>
                </div>
                <span className="eoe-acta-fecha">{acta.fecha}</span>
              </div>
            ))}
          </div>

          {/* EVENTOS PRÓXIMOS */}
          <div className="sh-card">
            <h2 className="sh-card-title">
              <CalendarDays size={17} /> Eventos próximos
            </h2>
            <div className="eoe-eventos-list">
              {EVENTOS.map((ev, i) => (
                <div key={i} className={`sh-evento-item sh-evento-item--${ev.tipo}`}>
                  <p className="sh-evento-fecha">
                    {ev.tipo === 'purple' && <Star size={11} />} {ev.fecha}
                  </p>
                  <p className="sh-evento-nombre">{ev.titulo}</p>
                  {ev.aula && (
                    <p className="sh-evento-lugar">
                      <MapPin size={10} /> {ev.aula}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <button className="sh-ver-todos">
              Ver calendario completo <ArrowRight size={13} />
            </button>
          </div>

        </div>
      </main>
    </div>
  )
}