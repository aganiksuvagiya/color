import { socialLinks, type SocialNetwork } from "@/lib/seo/site-config";

/** White brand marks, drawn in `currentColor`. */
export function SocialIcon({ name, className = "h-4 w-4" }: { name: SocialNetwork; className?: string }) {
  if (name === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="0.75" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  // Pinterest "P" mark (Simple Icons, CC0).
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
    </svg>
  );
}

// Each button is filled with its brand color (Instagram gradient, Pinterest red) and holds the white
// mark. On hover it lifts and casts a shadow in its own color.
const BUTTON_STYLE: Record<SocialNetwork, string> = {
  Instagram:
    "bg-[linear-gradient(45deg,#FEDA75_0%,#FA7E1E_25%,#D62976_50%,#962FBF_75%,#4F5BD5_100%)] hover:shadow-[0_8px_18px_rgba(214,41,118,0.38)]",
  Pinterest: "bg-[#E60023] hover:shadow-[0_8px_18px_rgba(230,0,35,0.32)]",
};

const ICON_SIZE: Record<SocialNetwork, string> = {
  Instagram: "h-[19px] w-[19px]",
  Pinterest: "h-5 w-5",
};

/** Round icon buttons for HueFlow's social profiles (footer). */
export function SocialIconLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2.5 ${className}`} aria-label="HueFlow on social media">
      {socialLinks.map((link) => (
        <li key={link.name}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={`HueFlow on ${link.name} (${link.handle})`}
            title={`${link.name}: ${link.handle}`}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-white shadow-[0_1px_2px_rgba(28,23,18,0.12)] transition duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1712] ${BUTTON_STYLE[link.name]}`}
          >
            <SocialIcon name={link.name} className={ICON_SIZE[link.name]} />
          </a>
        </li>
      ))}
    </ul>
  );
}
