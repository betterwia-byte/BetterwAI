import type { Link } from "@/data/config";
import Icon, { Arrow } from "@/components/Icon";

/** Une fiche d'enquete : un lien vers un reseau. */
export default function LinkCard({ link }: { link: Link }) {
  return (
    <a
      className={link.featured ? "card card--featured" : "card"}
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="card__icon">
        <Icon name={link.icon} />
      </span>
      <span className="card__text">
        {link.tag ? <span className="tag">{link.tag}</span> : <span className="card__num" aria-hidden="true" />}
        <span className="card__title">{link.title}</span>
        <span className="card__sub">{link.subtitle}</span>
      </span>
      <Arrow />
      <span className="visually-hidden">(nouvel onglet)</span>
    </a>
  );
}
