import { useNavigate } from "react-router-dom";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product, onNotify }) {
  const navigate = useNavigate();

  const defaultImage =
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700";

  const imageUrl = product?.image || defaultImage;

  const handleEditContent = () => {
    navigate("/results", { state: { product } });
  };

  const handleDownloadImage = () => {
    window.open(imageUrl, "_blank");
    if (onNotify) {
      onNotify("تم فتح الصورة بنجاح");
    }
  };

  const handleDelete = () => {
    if (window.confirm("هل أنت متأكد من حذف المنتج؟")) {
      const products = JSON.parse(localStorage.getItem("products")) || [];
      const updated = products.filter((p) => p.id !== product.id);
      localStorage.setItem("products", JSON.stringify(updated));
      if (onNotify) {
        onNotify("تم حذف المنتج بنجاح");
      }
      navigate("/"); // رجوع للقائمة بعد الحذف
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          src={imageUrl}
          alt={product?.name || "Product"}
          className={styles.image}
        />
      </div>

      <div className={styles.content}>
        <h3 className={styles.name}>{product?.name || "Product"}</h3>
        <p className={styles.time}>تم التحديث منذ ساعتين</p>

        <div className={styles.actions}>
          <button
            type="button"
            onClick={handleEditContent}
            className={styles.editButton}
          >
            تعديل المحتوى
          </button>
          <button
            type="button"
            onClick={handleDownloadImage}
            className={styles.downloadButton}
          >
            تحميل الصورة
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className={styles.deleteButton}
          >
            حذف المنتج
          </button>
        </div>
      </div>
    </div>
  );
}
