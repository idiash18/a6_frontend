import styles from './banner.module.css'
import Image from 'next/image';
export default function Banner (){
    return(
        <div className={styles.banner}>
        <Image src={'/img/cover.jpg'} 
        alt='cover'
        fill={true}
        priority
        objectFit='cover'
        />
            <div className={styles.bannertext}>
                <h1>where every event finds its venue</h1>
                <h3>Trust us with finding your venues, get ready to create perfect memories!</h3>
            </div>
        </div>
    )
}