import { closingProjectGroups } from "./projects";

function StatusIcon({ completed }: { completed: boolean }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" />{completed ? <path d="m8 12 2.5 2.5L16 9" /> : <path d="M12 7v5l3 2" />}</svg>;
}

export function ClosingProjects() {
  const projects = closingProjectGroups.flatMap((group) => group.projects);
  const completed = projects.filter((project) => project.status === "completed").length;
  return <section className="dec-section dec-projects-section dec-slide" id="diciembre-proyectos" data-december-slide>
    <div className="dec-container">
      <div className="dec-section-heading"><div><p className="dec-eyebrow">EL AÑO QUE CONSTRUIMOS</p><h2 tabIndex={-1}>Cierre de Proyectos 2026</h2></div><p className="dec-section-description">Lo que terminamos y lo que sigue en marcha para cerrar el año.</p></div>
      <dl className="dec-project-totals" aria-label="Resumen del cierre de proyectos">
        <div><dt>Proyectos</dt><dd>{projects.length}</dd></div>
        <div className="dec-project-total-completed"><dt>Terminados</dt><dd>{completed}</dd></div>
        <div className="dec-project-total-pending"><dt>Pendientes de cierre en 2026</dt><dd>{projects.length - completed}</dd></div>
      </dl>
      <div className="dec-project-groups">{closingProjectGroups.map((group) => (
        <article key={group.id} className={`dec-project-group dec-project-group-${group.id}`} aria-labelledby={`dec-project-${group.id}`} data-project-group>
          <header><h3 id={`dec-project-${group.id}`}>{group.name}</h3><span aria-label={`${group.projects.length} ${group.projects.length === 1 ? "proyecto" : "proyectos"}`}>{String(group.projects.length).padStart(2, "0")}</span></header>
          <ul>{group.projects.map((project) => (
            <li key={project.id} data-project-status={project.status}>
              <span className="dec-project-indicator"><StatusIcon completed={project.status === "completed"} /></span>
              <div className="dec-project-copy"><h4>{project.name}</h4>{project.detail && <p>{project.detail}</p>}</div>
              <span className="dec-project-status">{project.status === "completed" ? "Terminado" : "Pendiente"}</span>
            </li>
          ))}</ul>
        </article>
      ))}</div>
    </div>
  </section>;
}
