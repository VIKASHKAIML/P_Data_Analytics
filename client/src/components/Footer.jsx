import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-line py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-mist text-xs font-mono">© 2026 {profile.name}. All rights reserved.</p>
        <p className="text-mist text-xs font-mono">Built with the MERN stack + Three.js</p>
      </div>
    </footer>
  );
}
