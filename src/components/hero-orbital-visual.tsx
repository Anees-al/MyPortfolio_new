"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { PointerEvent } from "react";
import styles from "./hero-orbital-visual.module.css";

const springConfig = { stiffness: 90, damping: 22, mass: 0.6 };

export default function HeroOrbitalVisual() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const reducedMotion = useReducedMotion();
  const planetX = useSpring(
    useTransform(pointerX, [-1, 1], [-8, 8]),
    springConfig,
  );
  const planetY = useSpring(
    useTransform(pointerY, [-1, 1], [-8, 8]),
    springConfig,
  );
  const orbitX = useSpring(
    useTransform(pointerX, [-1, 1], [4, -4]),
    springConfig,
  );
  const orbitY = useSpring(
    useTransform(pointerY, [-1, 1], [4, -4]),
    springConfig,
  );
  const labelX = useSpring(
    useTransform(pointerX, [-1, 1], [-3, 3]),
    springConfig,
  );
  const labelY = useSpring(
    useTransform(pointerY, [-1, 1], [-3, 3]),
    springConfig,
  );

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || reducedMotion) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1);
    pointerY.set(((event.clientY - bounds.top) / bounds.height) * 2 - 1);
  }

  function resetPointer() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <motion.aside
      className={styles.artwork}
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <motion.div
        className={styles.orbitLayer}
        style={{ x: orbitX, y: orbitY }}
      >
        <svg
          className={styles.orbitSvg}
          viewBox="0 0 520 520"
          fill="none"
          aria-hidden="true"
        >
          <path
            id="orbital-path-one"
            className={`${styles.orbitPath} ${styles.orbitPathOne}`}
            d="M40 260C40 159 137 77 260 77C383 77 480 159 480 260C480 361 383 443 260 443C137 443 40 361 40 260Z"
          />
          <path
            id="orbital-path-two"
            className={`${styles.orbitPath} ${styles.orbitPathTwo}`}
            d="M126 91C220 48 356 103 420 224C484 345 458 430 365 428C272 426 164 331 100 210C57 129 65 96 126 91Z"
          />
          <path
            id="orbital-path-three"
            className={`${styles.orbitPath} ${styles.orbitPathThree}`}
            d="M260 34C352 34 427 135 427 260C427 385 352 486 260 486C168 486 93 385 93 260C93 135 168 34 260 34Z"
          />
          {reducedMotion ? (
            <g>
              <circle className={styles.satelliteBlue} cx="40" cy="260" r="5" />
              <circle
                className={styles.satelliteLime}
                cx="126"
                cy="91"
                r="4.5"
              />
              <circle
                className={styles.satelliteWhite}
                cx="260"
                cy="34"
                r="4"
              />
            </g>
          ) : (
            <g>
              <circle className={styles.satelliteBlue} r="5">
                <animateMotion
                  dur="30s"
                  begin="0.9s"
                  repeatCount="indefinite"
                  rotate="auto"
                >
                  <mpath href="#orbital-path-one" />
                </animateMotion>
              </circle>
              <circle className={styles.satelliteLime} r="4.5">
                <animateMotion
                  dur="24s"
                  begin="1.15s"
                  repeatCount="indefinite"
                  rotate="auto"
                >
                  <mpath href="#orbital-path-two" />
                </animateMotion>
              </circle>
              <circle className={styles.satelliteWhite} r="4">
                <animateMotion
                  dur="36s"
                  begin="1.4s"
                  repeatCount="indefinite"
                  rotate="auto"
                >
                  <mpath href="#orbital-path-three" />
                </animateMotion>
              </circle>
            </g>
          )}
        </svg>
      </motion.div>

      <motion.div
        className={styles.planetLayer}
        style={{ x: planetX, y: planetY }}
      >
        <span className={styles.planetAccent} />
        <motion.div
          className={styles.planetEntry}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 0.9, ease: "easeOut" }
          }
          whileHover={reducedMotion ? undefined : { scale: 1.045 }}
        >
          <div className={styles.planet}>
            <svg
              className={styles.surfaceLine}
              viewBox="0 0 240 240"
              fill="none"
              aria-hidden="true"
            >
              <path d="M14 139C55 86 91 89 119 117C151 149 180 153 226 109" />
            </svg>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className={`${styles.labelAnchor} ${styles.reactAnchor}`}
        style={{ x: labelX, y: labelY }}
        initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.55, delay: 1.05, ease: "easeOut" }
        }
      >
        <span className={`${styles.techLabel} ${styles.floatOne}`}>React</span>
      </motion.div>
      <motion.div
        className={`${styles.labelAnchor} ${styles.typescriptAnchor}`}
        style={{ x: labelX, y: labelY }}
        initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.55, delay: 1.22, ease: "easeOut" }
        }
      >
        <span className={`${styles.techLabel} ${styles.floatTwo}`}>
          TypeScript
        </span>
      </motion.div>
      <motion.div
        className={`${styles.labelAnchor} ${styles.nextAnchor}`}
        style={{ x: labelX, y: labelY }}
        initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.55, delay: 1.39, ease: "easeOut" }
        }
      >
        <span className={`${styles.techLabel} ${styles.floatThree}`}>
          Next.js
        </span>
      </motion.div>
      <motion.div
        className={`${styles.labelAnchor} ${styles.nodeAnchor}`}
        style={{ x: labelX, y: labelY }}
        initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.55, delay: 1.56, ease: "easeOut" }
        }
      >
        <span className={`${styles.techLabel} ${styles.floatFour}`}>
          Node.js
        </span>
      </motion.div>

      <span className={`${styles.star} ${styles.starOne}`} />
      <span className={`${styles.star} ${styles.starTwo}`} />
      <span className={styles.spark} />

      <motion.div
        className={styles.identityCard}
        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.55, delay: 1.75, ease: "easeOut" }
        }
        whileHover={reducedMotion ? undefined : { y: -3, scale: 1.03 }}
      >
        <span className={styles.codeMark}>{"{ }"}</span>
        <span>JS / UI</span>
      </motion.div>
    </motion.aside>
  );
}
