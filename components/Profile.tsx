import Image from "next/image";
import config from "@/data/config";

/** En-tete : logo, grand titre, phrase, Echo et Atlas. */
export default function Profile() {
  const { profile } = config;
  const { headline, image } = profile;

  return (
    <header className="intro">
      <div>
        <p className="kicker">{profile.kicker}</p>
        <p className="logo" aria-label={profile.name}>
          Betterw<span>AI</span>
        </p>
        <h1>
          {headline.before}
          <span className="mark">{headline.highlight}</span>
          {headline.after}
        </h1>
        <p className="lead">{profile.bio}</p>
        <p className="note">{profile.hint}</p>
      </div>
      <Image
        className="duo"
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        sizes="(min-width: 900px) 210px, 26vw"
        priority
      />
    </header>
  );
}
