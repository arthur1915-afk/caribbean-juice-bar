import { LockKeyhole } from "lucide-react";

export function FloatingAdminLink() {
  return (
    <a
      href="/admin"
      className="floating-admin-link"
      aria-label="Admin login"
      title="Admin"
    >
      <LockKeyhole size={13} strokeWidth={1.7} aria-hidden="true" />
    </a>
  );
}
