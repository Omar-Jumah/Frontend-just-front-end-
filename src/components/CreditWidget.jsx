import { useState } from "react";
import styles from "./CreditWidget.module.css";

export default function CreditWidget({ onNotify }) {
  const [credits, setCredits] = useState(100);

  const handleBuyCredits = () => {
    setCredits((prev) => prev + 50);

    if (onNotify) {
      onNotify("تمت إضافة 50 كريديت بنجاح");
    }
  };

  return (
    <div className={styles.widget}>
      <button
        type="button"
        className={styles.button}
        onClick={handleBuyCredits}
      >
        شراء كريديت
      </button>

      <div className={styles.info}>
        <p className={styles.label}>الكريديت المتاح</p>
        <h2 className={styles.value}>{credits}</h2>
      </div>
    </div>
  );
}