import type { CSSProperties } from "react";
import styles from "./christmas-login.module.css";

export function ChristmasDecorations() {
  return <>
    <div className={styles.background} aria-hidden="true"><span className={styles.moon} /><span className={styles.halo} /><span className={`${styles.star} ${styles.starOne}`}>✦</span><span className={`${styles.star} ${styles.starTwo}`}>✧</span><span className={`${styles.star} ${styles.starThree}`}>✦</span><span className={`${styles.star} ${styles.starFour}`}>✧</span></div>
    <div className={styles.lights} aria-hidden="true">{Array.from({ length: 19 }, (_, index) => <span className={`${styles.bulb}${index % 4 === 1 ? ` ${styles.farol}` : ""}`} key={index} style={{ "--light-left": `${2 + index * 5.3}%`, "--light-drop": `${Math.sin(index / 18 * Math.PI) * 19}px`, "--light-delay": `${-(index % 5) * .8}s` } as CSSProperties} />)}</div>
    <svg className={styles.ground} viewBox="0 0 1600 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 80c240-54 390-30 630-2 317 38 598-64 970-23v65H0Z" fill="#a8c7ad" opacity=".08" /><path d="M0 102c351-62 610 16 893-4 240-17 478-57 707-19v41H0Z" fill="#e5e9d8" opacity=".11" /></svg>
  </>;
}

export function ChristmasStory() {
  return <div className={styles.story}>
    <p className={styles.eyebrow}><span aria-hidden="true">✦</span> DICIEMBRE PARA COMPARTIR</p>
    <h1 id="login-title" className={styles.headline}>La Navidad<br />nos <em>reúne.</em></h1>
    <p className={styles.intro}>Entre luces, tradiciones e historias, hay un lugar para nuestro equipo. Celebremos juntos una Navidad muy nuestra.</p>
    <ChristmasOrnaments />
    <p className={styles.storyFooter}>Una Navidad de encuentros y buenos deseos.</p>
  </div>;
}

function ChristmasOrnaments() {
  const ornaments = [
    { left: "2%", size: "24%", drop: "100px", color: styles.goldBall, delay: "-2s", pattern: "✧" },
    { left: "28%", size: "34%", drop: "28px", color: styles.redBall, delay: "-5s", pattern: "✳" },
    { left: "65%", size: "27%", drop: "120px", color: styles.greenBall, delay: "-1s", pattern: "✦" },
    { left: "88%", size: "13%", drop: "30px", color: styles.goldBall, delay: "-4s", pattern: "✧" },
  ];
  return <div className={styles.ornaments} role="img" aria-label="Esferas navideñas rojas, verdes y doradas, colgadas con cintas y decoradas con estrellas.">
    <span className={styles.ornamentStar} aria-hidden="true">✦</span>
    {ornaments.map((ornament, index) => <div className={styles.hangingOrnament} aria-hidden="true" key={index} style={{ "--ornament-left": ornament.left, "--ornament-size": ornament.size, "--ornament-drop": ornament.drop, "--ornament-delay": ornament.delay } as CSSProperties}>
      <span className={styles.ornamentString} />
      <span className={styles.ornamentBow}><svg viewBox="0 0 80 40" fill="none"><path d="M40 26C5 30 2 5 15 6c14 1 23 16 25 20Zm0 0c35 4 38-21 25-20C51 7 42 22 40 26ZM40 26 28 39m12-13 14 13" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
      <span className={`${styles.bauble} ${ornament.color}`}><span className={styles.baubleCap} /><span className={styles.baubleMotif}>{ornament.pattern}</span><span className={styles.baubleStripe} /></span>
    </div>)}
  </div>;
}

export function ChristmasSprig() {
  return <svg className={styles.sprig} viewBox="0 0 110 100" fill="none" aria-hidden="true"><path d="M50 57C13 77 12 49 6 29c24 3 35 9 44 28ZM56 54c9-35 33-31 50-30-8 24-21 33-50 30ZM53 58c-1 27 21 37 37 35-7-21-14-30-37-35Z" fill="#3c6743" /><path d="M53 52C24 45 29 20 34 8c20 11 23 27 19 44Z" fill="#b33b3b" /><path d="M55 53C50 26 65 15 81 9c4 21-7 37-26 44Z" fill="#cf4d42" /><path d="M55 54c15-22 34-16 46-5-17 14-30 17-46 5Z" fill="#a92e36" /><path d="M55 55c29 4 30 23 26 36-19-9-27-20-26-36Z" fill="#c84a40" /><path d="M53 55c7 28-9 36-26 36 1-18 8-28 26-36Z" fill="#aa303a" /><path d="M52 53C23 68 10 52 8 38c21-3 33 4 44 15Z" fill="#d45b48" /><path d="m54 53 1-28M54 53l27-9M54 53l13 23M54 53 38 72M54 53 27 45" stroke="#eab280" strokeOpacity=".4" /><circle cx="54" cy="53" r="6" fill="#c5a15a" /><circle cx="50" cy="51" r="2" fill="#f2d98c" /><circle cx="56" cy="49" r="2" fill="#eed08a" /><circle cx="57" cy="55" r="2" fill="#f4da91" /><circle cx="51" cy="56" r="2" fill="#e9c47b" /></svg>;
}
