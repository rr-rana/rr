import Image from "next/image";
import { BatteryFull, Wifi } from "lucide-react";
import { FaSignal } from "react-icons/fa6";
import styles from "./phone-frame.module.css";

type PhoneFrameProps = {
  src: string;
  alt: string;
  className: string;
  large: boolean;
  native?: boolean;
  dark?: boolean;
};

const PhoneFrame = ({
  src,
  alt,
  className,
  large,
  native = false,
  dark = false,
}: PhoneFrameProps) => (
  <div className={"@container " + className}>
    <div className={styles.body}>
      <span aria-hidden className={styles.buttons} />
      <div className={styles.bezel}>
        <div
          className={styles.screen}
          style={{
            backgroundColor: dark ? "#262b2e" : "#fcfbf8",
            color: dark ? "white" : "black",
          }}
        >
          {/* Native captures already include the camera and system icons. */}
          {!native && (
            <div aria-hidden className={styles.status}>
              <span>9:41</span>
              <span className={styles.camera} />
              <span className="flex items-center justify-end gap-[1cqw]">
                <FaSignal size="3.7cqw" />
                <Wifi size="4cqw" strokeWidth={3} />
                <BatteryFull size="5.6cqw" strokeWidth={2.5} />
              </span>
            </div>
          )}
          <Image
            src={src}
            alt={alt}
            width={native ? 300 : 390}
            height={native ? 650 : 844}
            sizes={large ? "22vw" : "(min-width: 768px) 11vw, 20vw"}
            loading={large ? "eager" : "lazy"}
            className="w-full min-h-0 flex-1 object-cover object-top"
          />
          {!native && <span aria-hidden className={styles.gesture} />}
        </div>
      </div>
    </div>
  </div>
);

export { PhoneFrame };
