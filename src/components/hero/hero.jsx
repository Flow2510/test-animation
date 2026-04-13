import { useRef } from 'react';
import './hero.scss';
import { motion, useScroll, useTransform } from 'motion/react';

export default function Hero(){
    const ref=useRef(null)

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    })

    const transforms = {
        x: useTransform(scrollYProgress, [0, 1], [-16, -200]),
        y: useTransform(scrollYProgress, [0, 1], [0, 200]),
        scale: useTransform(scrollYProgress, [0, 1], [1, 0.8]),
    };

    const titleTransform = {
        x: useTransform(scrollYProgress, [0, 1], [0, 100]),
        y: useTransform(scrollYProgress, [0, 1], [0, 200]),
    }

    return(
        <section className='hero' ref={ref}>
            <video className='hero__background' src="" autoPlay loop muted></video>
            <motion.h2
                    style={ titleTransform }
                >
                    Lorem ipsum dolor sit amet
                </motion.h2>
                <motion.div 
                    className='hero__content'
                    style={ transforms }
                >
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusamus, quia quasi?</p>
                    <p>Corrupti consequuntur tenetur dolore nobis nesciunt natus perspiciatis est omnis tempore?</p>
                </motion.div>
                <motion.div 
                    className='hero__arrow'
                    style={ transforms }
                >
                    <i className="fa-solid fa-arrow-down"></i>
                </motion.div>
        </section>
    )
}