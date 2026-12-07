export function FloatingAdminLink() {
  return (
    <a
      href="/admin"
      className="floating-admin-link"
      aria-label="Admin login"
      title="Admin"
    >
      <span aria-hidden="true">↗</span>
      <span className="floating-admin-label">Admin</span>
    </a>
  );
}
