import { departmentContacts, sites } from "@/content/company";

export function DepartmentList() {
  return (
    <aside className="department-list" aria-label="Contactos por departamento">
      <section>
        <h2>Escríbenos</h2>
        {departmentContacts.map((contact) => (
          <div className="department-contact" key={contact.reason}>
            <h3>{contact.label}</h3>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <p>{contact.description}</p>
          </div>
        ))}
      </section>
      <section className="department-sites">
        <h2>Sedes</h2>
        {sites.map((site) => (
          <address key={site.name}>
            <strong>{site.name} · {site.city}</strong>
            <span>{site.address}</span>
            <span>{site.role}</span>
          </address>
        ))}
      </section>
    </aside>
  );
}