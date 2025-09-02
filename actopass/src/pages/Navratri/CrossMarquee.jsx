import React from "react";
import styles from "./CrossMarquee.module.css";

const CrossMarquee = ({
  items = [],
  bgColor = "#000",
  textColor = "#fff",
  speed = 20, 
}) => {
  const repeatedItems = [...items, ...items]; 
  return (
    <div className={styles.wrapper} style={{ backgroundColor: bgColor,  }}>
      <div
        className={styles.marquee}
        style={{ animationDuration: `${speed}s` }}
      >
        <div className={styles.track}>
          {repeatedItems.map((text, idx) => (
            <span
              key={idx}
              className={styles.item}
              style={{ color: "#481277" }}
              
            >
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CrossMarquee;
