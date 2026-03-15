import styles from "./productcard.module.css";
import Image from "next/image";
import InteractiveCard from "./InteractiveCard";

export default function Card({
  venueName,
  imgSrc,
  rating,
  onRate,
}: {
  venueName: string;
  imgSrc: string;
  rating: number;
  onRate: (venueName: string, rating: number) => void;
}) {
  return (
    <InteractiveCard>
      <div className={styles.card}>
        
        <div className={styles.cardimg}>
          <Image
            src={imgSrc}
            alt="Venue Picture"
            fill
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className={styles.cardtext}>
          {venueName}

          <div style={{ marginTop: "5px" }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                style={{
                  cursor: "pointer",
                  fontSize: "20px",
                  color: star <= rating ? "gold" : "lightgray",
                }}
                onClick={() => onRate(venueName, star)}
              >
                ★
              </span>
            ))}
          </div>

        </div>

      </div>
    </InteractiveCard>
  );
}