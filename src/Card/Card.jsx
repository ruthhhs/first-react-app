// karna di dalam modul, jadi props harus pake `styles.`, kalau engga nanti html nya ngedetect sebagai string biasa
import styles from './Card.module.css'

function Card({ 
    // ini dafault kalau ga ada props
    cardImage = null,
    cardTitle = "Title", 
    cardDesc = "Description",
}){
    return(
        <div className={styles.card}>
            {/* ini if else, kalau imagenya null, nanti jadi kotak abu abu */}
            {cardImage ? (
                <img
                    className={styles.cardImage}
                    src={cardImage}
                    alt={cardTitle}
                />
            ) : (
                <div className={styles.cardImagePlaceholder} />
            )}
            <h2 className={styles.cardTitle}>
                {cardTitle}
            </h2>
            <p className={styles.cardDesc}>
                {cardDesc}
            </p>
        </div>
    );
}

export default Card