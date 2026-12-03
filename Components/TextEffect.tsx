import { TypeAnimation } from "react-type-animation";
import { useLanguage } from "@/context/LanguageContext";

const TextEffect = () => {
  const { t } = useLanguage();
  const roles = t("hero.roles") as string[];

  // Build sequence: [role, delay, role, delay, ...]
  const sequence: (string | number)[] = [];
  if (Array.isArray(roles)) {
    roles.forEach((role) => {
      sequence.push(role);
      sequence.push(1500);
    });
  }

  // The typed roles wrap to 1 or 2 lines depending on their length. Reserving the height of
  // two lines (one on tablets, where every role fits on one line) keeps the hero from jumping
  // each time a role is typed: that jump was the site's main layout-shift (CLS) problem.
  return (
    <div className="text-[1.8rem] md:text-[2.5rem] lg:text-[3rem] font-bold uppercase leading-[1.25] min-h-[2.5em] md:min-h-[1.25em] lg:min-h-[2.5em]">
      <TypeAnimation
        key={sequence.join(",")}
        sequence={sequence}
        speed={50}
        style={{ color: "var(--accent-green)" }}
        repeat={Infinity}
      />
    </div>
  );
};

export default TextEffect;