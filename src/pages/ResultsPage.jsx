import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import styles from "./ResultsPage.module.css";

export default function ResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const product = location.state?.product;

  const defaultImage =
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700";

  const [result, setResult] = useState({
    score: "95%",
    description:
      "نسخة عربية احترافية لعرض المنتج بأسلوب تسويقي جذاب يبرز الجودة والتصميم العصري ويشجع العملاء على الشراء.",
    ad:
      "اكتشف منتجك الجديد الآن بتصميم عصري وجودة عالية. مناسب للمتاجر الإلكترونية ومنصات التواصل الاجتماعي.",
    hashtags: "#متجر_إلكتروني #تسويق #منتج #عروض #SmartShop",
    image: product?.image || defaultImage,
  });

  const [toast, setToast] = useState("");

  const showToast = (message) => {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2500);
  };

  useEffect(() => {
    fetch("http://localhost:5000/api/ai/result")
      .then((res) => res.json())
      .then((data) => {
        setResult({
          score: data.score || "95%",
          description:
            data.description ||
            "نسخة عربية احترافية لعرض المنتج بأسلوب تسويقي جذاب يبرز الجودة والتصميم العصري ويشجع العملاء على الشراء.",
          ad:
            data.ad ||
            "اكتشف منتجك الجديد الآن بتصميم عصري وجودة عالية. مناسب للمتاجر الإلكترونية ومنصات التواصل الاجتماعي.",
          hashtags:
            data.hashtags ||
            "#متجر_إلكتروني #تسويق #منتج #عروض #SmartShop",
          image: product?.image || data.image || defaultImage,
        });
      })
      .catch(() => {});
  }, [product]);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    showToast("تم نسخ المحتوى بنجاح");
  };

  const handleDownloadImage = () => {
    window.open(result.image, "_blank");
    showToast("تم فتح الصورة في تبويب جديد");
  };

  const handleRegenerate = () => {
    setResult((prev) => ({
      ...prev,
      score: "98%",
      description:
        "وصف تسويقي جديد ومحسّن يبرز قيمة المنتج، جودة التصميم، وتجربة الاستخدام بطريقة جذابة ومناسبة للمتاجر الإلكترونية.",
      ad:
        "ارفع مستوى متجرك الآن مع هذا المنتج المميز. تصميم أنيق، جودة عالية، وتجربة تسوق تجعل العميل يضغط شراء بثقة.",
      hashtags: "#تسوق #منتجات #تسويق_رقمي #SmartShopAI #عروض",
    }));

    showToast("تم توليد نسخة جديدة من المحتوى");
  };

  return (
    <div className={styles.page}>
      {toast && <div className={styles.toast}>{toast}</div>}

      <div className={styles.container}>
        <main className={styles.main}>
          <div className={styles.header}>
            <button
              type="button"
              className={styles.backButton}
              onClick={() => navigate("/")}
            >
              العودة للداشبورد
            </button>

            <div>
              <p className={styles.kicker}>AI Generated Result</p>
              <h1 className={styles.title}>نتيجة الذكاء الاصطناعي</h1>
            </div>
          </div>

          <div className={styles.grid}>
            <section className={styles.glassCard}>
              <div className={styles.cardHeader}>
                <h2>الصورة المحسّنة</h2>
                <span>Preview</span>
              </div>

              <img
                src={result.image}
                alt={product?.name || "product"}
                className={styles.imageGlow}
              />

              <div className={styles.actions}>
                <button
                  type="button"
                  className={styles.cyanButton}
                  onClick={handleDownloadImage}
                >
                  تحميل الصورة
                </button>

                <button
                  type="button"
                  className={styles.pinkButton}
                  onClick={handleRegenerate}
                >
                  إعادة التوليد
                </button>
              </div>
            </section>

            <section className={styles.contentColumn}>
              <div className={styles.scoreCard}>
                <div>
                  <h2>المحتوى المنشأ</h2>
                  <p>مقياس الجودة</p>
                  <strong>ممتاز</strong>
                </div>

                <div className={styles.scoreCircle}>{result.score}</div>
              </div>

              <ResultSection
                title="وصف المنتج"
                content={result.description}
                onCopy={copyToClipboard}
              />

              <ResultSection
                title="إعلان التواصل الاجتماعي"
                content={result.ad}
                onCopy={copyToClipboard}
              />

              <ResultSection
                title="الوسوم المقترحة"
                content={result.hashtags}
                onCopy={copyToClipboard}
              />
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

function ResultSection({ title, content, onCopy }) {
  return (
    <div className={styles.glassCard}>
      <div className={styles.sectionHeader}>
        <button
          type="button"
          onClick={() => onCopy(content)}
          className={styles.copyBtn}
        >
          نسخ
        </button>

        <h3 className={styles.sectionTitle}>{title}</h3>
      </div>

      <p className={styles.sectionText}>{content}</p>
    </div>
  );
}