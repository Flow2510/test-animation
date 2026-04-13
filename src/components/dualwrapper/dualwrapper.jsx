import { useRef } from 'react';
import './dualwrapper.scss';
import { motion, useScroll, useTransform } from 'motion/react';

export default function DualWrapper({ sectionBref }) {
    const ref = useRef(null);

    const { scrollYProgress: progressA } = useScroll({
        target: ref,
        offset: ["start end", "end end"]
    });

    const { scrollYProgress: progressB } = useScroll({
        target: sectionBref,
        offset: ["20% end", "start start"]
    });

    const width =  useTransform(progressA, [0, 1], ["10%", "100%"]);
    const x= useTransform(progressA, [0, 1], [-200, 0]);

    const opacity = useTransform(progressB, [0, 1], [1, 0.5])
    const scale = useTransform(progressB, [0, 1], [1, 0.8])

    return(
        <motion.section className='dual-wrapper' style={{ opacity }}>
            <motion.div className='dual-wrapper__wrapper' style={{ scale, transformOrigin: "top" }}>
                <div className='dual-wrapper__content'>
                    <h2>title</h2>
                    <div>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quo quidem aut officiis et aliquam iure exercitationem, perferendis eaque, accusamus earum odit, eligendi consectetur! Commodi mollitia inventore placeat nesciunt molestiae cupiditate?</p>
                        <a href="#">Link text</a>
                    </div>
                </div>
                <div className='dual-wrapper__gallery' ref={ref}>
                    <motion.article className='dual-wrapper__item' style={{ width }}>
                        <div className='dual-wrapper__item-wrapper'>
                            <img src="/src/assets/images/Capture d'écran 2026-04-12 215457.png" alt="" />
                            <div>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                            </div>
                        </div>
                    </motion.article>
                    <article className='dual-wrapper__item'>
                        <div className='dual-wrapper__item-wrapper'>
                            <motion.img 
                                style={{ x }}
                                className='dual-wrapper__item-image dual-wrapper__item-image--right' 
                                src="/src/assets/images/Capture d'écran 2026-04-12 215608.png" 
                                alt="" 
                            />
                            <div>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                            </div>
                            <div>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                            </div>
                        </div>
                    </article>
                </div>
            </motion.div>
        </motion.section>
    )
}