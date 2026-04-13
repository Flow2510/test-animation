import { use, useEffect, useRef, useState } from 'react';
import './carousel.scss'
import { motion, useMotionValue, useScroll, useTransform } from 'motion/react';
import { animate } from 'motion';

const images = ["/src/assets/images/Capture d'écran 2026-04-12 215457.png", "/src/assets/images/Capture d'écran 2026-04-12 215608.png", "/src/assets/images/Capture d'écran 2026-04-12 215457.png", "/src/assets/images/Capture d'écran 2026-04-12 215608.png"];
const categories = ["category 1", "category 2", "category 3", "category 4"]

export default function Carousel(){
    const [carouselIndex, setCarouselIndex] = useState(0)
    const timerRef = useRef(null);
    const sectionRef = useRef(null)
    const progress = useMotionValue(0);
    const progressWidth = useTransform(progress, [0, 1], ["0%", "100%"]);

    useEffect(() => {
        startAutoPlay();

        return () => clearInterval(timerRef.current);
    }, []);

    useEffect(() => {
        progress.set(0);

        animate(progress, 1, {
            duration: 3,
            ease: "linear"
        });
    }, [carouselIndex]);

    const startAutoPlay = () => {
        clearInterval(timerRef.current);

        timerRef.current = setInterval(() => {
            setCarouselIndex(prev => (prev + 1) % images.length);
        }, 3000);
    };

    const handleDotClick = (i) => {
        setCarouselIndex(i);
        startAutoPlay();
    };

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    })

    const width = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], ["40%", "100%", "100%", "40%"])

    return(
        <section className="carousel" ref={sectionRef}>
            <motion.div 
                style={{ width }}
                className='carousel__wrapper'
            >
                <img className='carousel__wrapper-image' src={images[carouselIndex]} alt="" />
                <div className='carousel__overlay'></div>
                <div className='carousel__categories'>
                    {categories.map((cat, index) => (
                        <div className={index === carouselIndex ? "carousel__item carousel__item--active" : "carousel__item"} key={cat + index}>
                            <div className={`carousel__progression${index === carouselIndex ? " carousel__progression--active" : ""}`}>
                                <motion.div className='carousel__progression-bar' style={{ width: progressWidth }}></motion.div>
                            </div>
                            <button className='carousel__item-button' value={index} onClick={() => handleDotClick(index)}>
                                {cat}
                            </button>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    )
}