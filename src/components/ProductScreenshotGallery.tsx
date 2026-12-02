'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ProductScreenshotGallery.module.css';

type Screenshot = { src: string; alt: string };

const screenshots: Record<string, Screenshot[]> = {
  'bankey-jobs': [
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bankey%20jobs%20country%20india-dBxIUBYMCYmaz2s14sAdlrjEqlWBXo.png', alt: 'Bankey Jobs banking opportunities in India' },
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bankey%20jobs%20country%20saudi%20arabia-PjwFsqAR6O5IBrmIpEM3IAtmUdYDwL.png', alt: 'Bankey Jobs banking opportunities in Saudi Arabia' },
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bankey%20jobs%20country%20pakistan-tUyk2S6hmnYirE29DfWH6ce3Sh8Muj.png', alt: 'Bankey Jobs banking opportunities in Pakistan' },
  ],
  'apna-millionaire-business': [
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/apna%20millionaire%20business%20app%20Favorite%20screen-P6PTWzMC3yKEHI4idGtoj8a9CuO4jD.jpg', alt: 'Apna Millionaire Business favorite business plans' },
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/apna%20millionaire%20business%20app%20community%20support-njeAaAsA1aIoHc1JO45gjjFT8mQXeT.png', alt: 'Apna Millionaire Business community and support' },
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/apna%20millionaire%20business%20app%20subscription%20plan%20buying%20screen-yUUhCAUwSDYxb2QxGNgxVxkV2BDW6I.png', alt: 'Apna Millionaire Business subscription checkout' },
  ],
  'apna-career': [
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/apna%20career%20ui%20ux-rXWi4w1N19Ntzym1HxwaUxWbmq65x2.png', alt: 'Apna Career home and trending skills' },
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/apna%20career%20explore%20industry%20screen-wqoA44Y4YYuPtvSSMP8VOskf0cR8C8.png', alt: 'Apna Career industry exploration screen' },
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/apna%20career%20plan%20moniter%20%26%20plan%20buying%20screen-tM7E7AJ8miuGxhau9pPM36RsQ3Mjcr.png', alt: 'Apna Career access and subscription plans' },
  ],
};

export function ProductScreenshotGallery({ projectId, projectName }: { projectId: string; projectName: string }) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const images = screenshots[projectId] ?? [];

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(gallery);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={galleryRef}
      className={`${styles.gallery} ${visible ? styles.visible : ''}`}
      aria-label={`${projectName} screenshots`}
      role="region"
      tabIndex={0}
    >
      {images.map((image, index) => (
        <div className={`${styles.card} ${styles[`card${index + 1}`]}`} key={image.src}>
          <img src={image.src} alt={image.alt} loading="lazy" decoding="async" width={720} height={1600} />
        </div>
      ))}
    </div>
  );
}
