import './jefededepartamento.css'
import { useState, useEffect } from 'react'
import { Home, Users, Calendar, BookOpen, MessageSquare, User, LogOut, Menu, X, Clock3 } from 'lucide-react'
import logoColegio from '../assets/LOGO_2.png'

const NAV_ITEMS = [
  { id: 'inicio',      icon: Home,           label: 'Inicio'       },
  { id: 'docentes',    icon: Users,          label: 'Docentes'     },
  { id: 'horarios',    icon: Calendar,       label: 'Horarios'     },
  { id: 'materias',    icon: BookOpen,       label: 'Materias'     },
  { id: 'chat',        icon: MessageSquare,  label: 'Chat General' },
  { id: 'perfil',      icon: User,           label: 'Perfil'       },
]

const DOCENTES = [
  { nombre: 'Roberto Díaz',  materias: 'Matemática, Álgebra', horas: '20h semanales', activo: true  },
  { nombre: 'Elena Torres',  materias: 'Física',              horas: '12h semanales', activo: true  },
  { nombre: 'Pablo Sosa',    materias: 'Química',             horas: '16h semanales', activo: true  },
  { nombre: 'Ana Herrera',   materias: 'Biología',            horas: '10h semanales', activo: false },
]

export default function JefeDepartamento({ onLogout, username }) {
  const nombre = username || 'Carlos Medina'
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
              <span className="sh-user-role">Jefe de Departamento</span>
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
              <p className="sh-hero-welcome">Bienvenido</p>
              <h1 className="sh-hero-name">{nombre}</h1>
              <p className="sh-hero-date"><Calendar size={13} /> {fechaHoy}</p>
              <div className="sh-hero-tags">
                <span className="sh-hero-tag">Jefe de Departamento</span>
                <span className="sh-hero-tag">4 docentes a cargo</span>
              </div>
            </div>
            <div className="sh-hero-right">
              <div className="sh-hero-clock">
                <Clock3 size={16} /> {hora}
              </div>
            </div>
          </div>

          {/* HEADER */}
          <div className="jd-header">
            <h2 className="jd-title">Jefe de Departamento</h2>
            <p className="jd-subtitle">Gestión de docentes · Horarios y materias</p>
          </div>

          {/* STATS */}
          <div className="jd-stats">
            <div className="sh-card jd-stat-card">
              <Users size={28} color="var(--navy)" />
              <div>
                <p className="jd-stat-number">34</p>
                <p className="jd-stat-label">Docentes totales</p>
              </div>
            </div>
            <div className="sh-card jd-stat-card">
              <BookOpen size={28} color="var(--navy)" />
              <div>
                <p className="jd-stat-number">18</p>
                <p className="jd-stat-label">Materias activas</p>
              </div>
            </div>
            <div className="sh-card jd-stat-card">
              <Calendar size={28} color="var(--navy)" />
              <div>
                <p className="jd-stat-number">12</p>
                <p className="jd-stat-label">Cursos con horario</p>
              </div>
            </div>
          </div>

          {/* DOCENTES */}
          <div className="sh-card">
            <div className="jd-card-header">
              <h2 className="sh-card-title">Docentes del departamento</h2>
              <a href="#" className="jd-gestionar">Gestionar &gt;</a>
            </div>
            <div className="jd-docentes-grid">
              {DOCENTES.map((doc, i) => (
                <div key={i} className={`jd-docente-row ${!doc.activo ? 'jd-docente-inactivo' : ''}`}>
                  <div>
                    <p className="jd-docente-nombre">{doc.nombre}</p>
                    <p className="jd-docente-materia">{doc.materias}</p>
                    <p className="jd-docente-horas">{doc.horas}</p>
                  </div>
                  <button className="jd-btn-editar">Editar</button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}