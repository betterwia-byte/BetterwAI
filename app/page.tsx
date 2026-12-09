import Profile from "@/components/Profile";
import LinkCard from "@/components/LinkCard";
import config from "@/data/config";

export default function Home() {
  const { links, footer } = config;

  return (
    <main className="page">
      <Profile />

      <nav aria-label="Réseaux de BetterwAI">
        <ul className="links">
          {links.map((link) => (
            <li key={link.url}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>
      </nav>

      <footer className="foot">
        <span>{footer.left}</span>
        <span>{footer.right}</span>
      </footer>
    </main>
  );
}
