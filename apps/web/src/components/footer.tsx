import type { Profile } from "@rizki/content";

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="border-t border-line py-10 text-xs text-muted">
      <div className="container-apple flex flex-col justify-between gap-3 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Dibuat dengan Next.js & Hono.
        </p>
        <p>{profile.location}</p>
      </div>
    </footer>
  );
}
