import styles from "./whatido.module.css";
import WhatIDoCards from "./whatido-cards";

export default function WhatIDo() {
  return (
    <section className={styles.section} aria-labelledby="whatido-title">
      <div className={styles.content}>
        <header className={styles.heading}>
          <div className={styles.headingMain}>
            <p className={styles.eyebrow}>What I do</p>
            <h2 id="whatido-title">One mindset. Multiple Platforms.</h2>
          </div>
          <p className={styles.intro}>
            <span className={styles.introLead}>
              My core strength is frontend engineering with React.
            </span>
            <span>
              I also enjoy connecting the pieces to help deliver complete
              digital experiences.
            </span>
          </p>
          <div className={styles.platformArt} aria-hidden="true">
            <div className={styles.artOrbit}>
              <span className={styles.artOrbitDot} />
            </div>
            <div className={styles.platformBlob} />
            <div className={styles.browserWindow}>
              <div className={styles.browserBar}>
                <span />
                <span />
                <span />
              </div>
              <div className={styles.browserBody}>
                <span className={styles.uiBar} />
                <span className={styles.uiBarShort} />
                <span className={styles.uiBlock} />
              </div>
            </div>
            <div className={styles.phoneFrame}>
              <span className={styles.phoneNotch} />
              <span className={styles.phoneBlock} />
              <span className={styles.phoneLine} />
              <span className={styles.phoneLineShort} />
            </div>
            <span className={styles.platformSpark} />
          </div>
        </header>

        <WhatIDoCards />
      </div>
    </section>
  );
}
