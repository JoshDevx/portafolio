import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { Link, navigate } from '../lib/router.jsx';
import { supabase, isSupabaseConfigured } from '../lib/supabase.js';
import {
  listProjects,
  createProject,
  updateProject,
  deleteProject,
} from '../services/projectsService.js';
import ProjectTable from '../components/admin/ProjectTable.jsx';
import ProjectForm, { EMPTY_PROJECT } from '../components/admin/ProjectForm.jsx';
import Notice from '../components/ui/Notice.jsx';
import { SITE } from '../data/site.js';
import '../components/ui/Button.css';
import '../styles/forms.css';
import './AdminPage.css';

/** Panel privado: listado, creación, edición y eliminación de proyectos. */
export default function AdminPage() {
  const { session, isAdmin, loading } = useAuth();

  // Sin sesión: al login
  useEffect(() => {
    if (!loading && !session) navigate('/login', { replace: true });
  }, [loading, session]);

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate('/login', { replace: true });
  }

  return (
    <div className="admin">
      <header className="admin__header">
        <div className="container admin__header-inner">
          <Link to="/" className="site-header__brand">
            {SITE.name}
          </Link>
          <nav aria-label="Panel" className="admin__nav">
            <Link to="/" className="site-nav__link">
              Ver portafolio
            </Link>
            {session && (
              <button type="button" className="btn btn--secondary btn--small" onClick={handleLogout}>
                Cerrar sesión
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="container admin__main">
        <h1 className="admin__title">Panel de proyectos</h1>

        {!isSupabaseConfigured && (
          <Notice type="error">Falta configurar Supabase en el archivo .env.local.</Notice>
        )}
        {loading && <p role="status">Comprobando sesión…</p>}
        {!loading && session && !isAdmin && <NotAdminNotice email={session.user.email} />}
        {!loading && session && isAdmin && <ProjectManager />}
      </main>
    </div>
  );
}

function NotAdminNotice({ email }) {
  return (
    <div className="admin__panel">
      <Notice type="info">
        Has iniciado sesión como {email}, pero esta cuenta no tiene permisos de administración.
      </Notice>
      <p className="admin__help">
        Para activarla, ejecuta <code>supabase/make-admin.sql</code> en el SQL Editor de Supabase
        con este correo y recarga la página.
      </p>
    </div>
  );
}

/** Gestión de proyectos (solo se muestra a administradores). */
function ProjectManager() {
  const [projects, setProjects] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [editing, setEditing] = useState(null); // null = listado; objeto = formulario
  const [message, setMessage] = useState({ type: 'info', text: '' });

  const loadProjects = useCallback(async () => {
    setLoadingList(true);
    try {
      setProjects(await listProjects());
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  function openForm(project) {
    setMessage({ type: 'info', text: '' });
    setEditing(project);
    window.scrollTo(0, 0);
  }

  async function handleSave(payload) {
    if (editing.id) {
      await updateProject(editing.id, payload);
      setMessage({ type: 'success', text: `Proyecto «${payload.title}» actualizado.` });
    } else {
      await createProject(payload);
      setMessage({ type: 'success', text: `Proyecto «${payload.title}» creado.` });
    }
    setEditing(null);
    loadProjects();
  }

  async function handleDelete(project) {
    try {
      await deleteProject(project.id);
      setProjects((current) => current.filter((item) => item.id !== project.id));
      setMessage({ type: 'success', text: `Proyecto «${project.title}» eliminado.` });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  }

  if (editing) {
    return (
      <section className="admin__panel" aria-labelledby="form-titulo">
        <h2 id="form-titulo" className="admin__subtitle">
          {editing.id ? `Editar «${editing.title}»` : 'Nuevo proyecto'}
        </h2>
        <ProjectForm
          key={editing.id ?? 'nuevo'}
          initialValues={{ ...EMPTY_PROJECT, ...editing }}
          onSubmit={handleSave}
          onCancel={() => setEditing(null)}
        />
      </section>
    );
  }

  return (
    <section className="admin__panel" aria-labelledby="listado-titulo">
      <div className="admin__toolbar">
        <h2 id="listado-titulo" className="admin__subtitle">
          Proyectos ({projects.length})
        </h2>
        <button type="button" className="btn btn--primary" onClick={() => openForm(EMPTY_PROJECT)}>
          Nuevo proyecto
        </button>
      </div>

      <Notice type={message.type}>{message.text}</Notice>

      {loadingList ? (
        <p role="status">Cargando proyectos…</p>
      ) : (
        <ProjectTable projects={projects} onEdit={openForm} onDelete={handleDelete} />
      )}
    </section>
  );
}
