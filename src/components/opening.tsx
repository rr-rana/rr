import { profile } from "@/data/site";
import styles from "./opening.module.css";

const Opening = () => (
  <div aria-hidden="true" className={styles.opening}>
    <div className={`${styles.sweep} absolute inset-0 bg-accent`} />
    <div
      className={`${styles.curtain} grain absolute inset-0 grid place-items-center bg-[#151515] text-[#fcfbf9]`}
    >
      <div className={`${styles.identity} grid justify-items-center`}>
        <div className="flex items-baseline overflow-hidden px-[.22em] text-[clamp(5rem,10vw,9rem)] font-black leading-none">
          <span className="flex -skew-x-[11deg] tracking-[-.16em]">
            <span className={styles.letter}>M</span>
            <span className={styles.letter}>R</span>
          </span>
          <span
            className={`${styles.dot} ml-[.19em] size-[.125em] rounded-full bg-accent`}
          />
        </div>
        <span
          className={`${styles.name} mt-2 pl-[.38em] text-[clamp(.65rem,1vw,.9rem)] font-medium tracking-[.38em] uppercase`}
        >
          {profile.name}
        </span>
      </div>
    </div>
  </div>
);

export { Opening };
