import { useEffect, useRef, useState } from 'react';
import './gallery.scss'
import { motion, useScroll, useTransform } from 'motion/react';

export default function Gallery() {
    const data = [
        {
            "image": "/src/assets/images/Capture d'écran 2026-04-12 215457.png",
            "text": "Aut voluptates deleniti commodi quod. Commodi, mollitia earum veniam ea quae accusamus officiis ad?"
        },
        {
            "image": "/src/assets/images/Capture d'écran 2026-04-12 215608.png",
            "text": "Lorem ipsum dolor sit amet consectetur, adipisicing elit. "
        },
        {
            "image": "/src/assets/images/Capture d'écran 2026-04-12 215457.png",
            "text": "Aut voluptates deleniti commodi quod. Commodi, mollitia earum veniam ea quae accusamus officiis ad?"
        },
        {
            "image": "/src/assets/images/Capture d'écran 2026-04-12 215608.png",
            "text": "Lorem ipsum dolor sit amet consectetur, adipisicing elit. "
        },
        {
            "image": "/src/assets/images/Capture d'écran 2026-04-12 215457.png",
            "text": "Aut voluptates deleniti commodi quod. Commodi, mollitia earum veniam ea quae accusamus officiis ad?"
        },
        {
            "image": "/src/assets/images/Capture d'écran 2026-04-12 215608.png",
            "text": "Lorem ipsum dolor sit amet consectetur, adipisicing elit. "
        },
        {
            "image": "/src/assets/images/Capture d'écran 2026-04-12 215457.png",
            "text": "Aut voluptates deleniti commodi quod. Commodi, mollitia earum veniam ea quae accusamus officiis ad?"
        }
    ]

    const sectionRef = useRef(null);
    const containerRef = useRef(null);

    const PADDING = 16
    const [distance, setDistance] = useState(0);

    useEffect(() => {
        if (!containerRef.current) return;

        const totalWidth = containerRef.current.scrollWidth;
        const visibleWidth = containerRef.current.clientWidth;

        setDistance((totalWidth + PADDING) - visibleWidth);
    }, [data]);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"]
    })

    const x = useTransform(scrollYProgress, [ 0, 1 ], [0, -distance])

    return(
        <section className='gallery' ref={sectionRef}>
            <div className='gallery__sticky'>
                <h2>Title Text</h2>
                <motion.div className='gallery__wrapper' style={{ x }} ref={containerRef}>
                    {data.map((d, index) => (
                        <motion.article 
                            initial={{ x: PADDING }}
                            whileInView={{ x: 0 }}
                            transition={{ duration: 0.5 }}
                            key={d + index}
                            className='card'
                        >
                            <div className='card__index'>
                                <p>
                                    0{index + 1}
                                </p>
                            </div>
                            <div className='card__separation'>
                                <div className='card__separation-dot'></div>
                                <motion.div 
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "100%" }}
                                    viewport={{ amount: 1, once: true }}
                                    transition={{ duration: 0.8 }}
                                    className='card__separation-line'
                                ></motion.div>
                            </div>
                            <div className='card__image-wrapper'>
                                <img className='card__image' src={d.image} alt="" />
                            </div>
                            <div className='card__content'>
                                <p>{d.text}</p>
                            </div>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}