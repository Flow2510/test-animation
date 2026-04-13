import { motion, useScroll, useTransform } from 'motion/react';
import './intro.scss';
import { useRef } from 'react';
import AnimatedText from '../animatedtext/animatedtext';

export default function Intro({ sectionBref }) {

    const galleryRef = useRef()
    const { scrollYProgress } = useScroll({
        target: galleryRef,
        offset: ["start end", "end start"]
    });
    const y = useTransform(scrollYProgress, [0, 1], ["0", "-200px"]);

    return(
        <section className='intro' ref={sectionBref}>
            <div className='intro__wrapper'>
                <div className='intro__content'>
                    <p className='intro__content-text'>
                        <span className='intro__content-text--opacity'>Lorem ipsum dolor sit amet.</span> 
                        <AnimatedText 
                            text={"Consectetur adipisicing elit. Error illum unde officia tempora. Officiis laborum expedita harum illum earum ad maiores, iste blanditiis architecto, reprehenderit pariatur? Consectetur eligendi nesciunt quam?"}
                        />
                    </p>
                </div>
                <div className='intro__gallery' ref={galleryRef}>
                    <div className='intro__item'>
                        <motion.img style={{ y }} className='intro__item-image' src="/src/assets/images/Capture d'écran 2026-04-12 215457.png" alt="" />
                    </div>
                    <div className='intro__item'>
                        <motion.img style={{ y }} className='intro__item-image' src="/src/assets/images/Capture d'écran 2026-04-12 215608.png" alt="" />
                    </div>
                </div>
                <div className='intro__features'>
                    <div className='intro__features-wrapper'>
                        <p className='intro__features-subtitle'>Subtitle Text</p>
                        <h2 className='intro__features-title'>Title Text</h2>
                    </div>
                    <div className='intro__features-content'>
                        <p className='intro__features-text'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laborum placeat possimus cumque perspiciatis assumenda provident consequuntur quo. Modi neque suscipit doloribus consectetur, quasi molestiae illo? Sint quibusdam perferendis doloremque reprehenderit?</p>
                        <p className='intro__features-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit vitae hic recusandae? Iure voluptatibus dignissimos nobis porro molestiae laborum, asperiores labore aliquid eveniet. Exercitationem, molestiae! Quas sequi molestiae temporibus libero?</p>
                        <div className='intro__feature'>
                            <h3 className='intro__feature-title'>title text</h3>
                            <p className='intro__feature-text'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corrupti eius nesciunt quia accusantium repudiandae earum ex. Vero eos molestias officiis porro ipsum error soluta.</p>
                        </div>
                        <div className='intro__feature'>
                            <h3 className='intro__feature-title'>title text</h3>
                            <p className='intro__feature-text'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corrupti eius nesciunt quia accusantium repudiandae earum ex. Vero eos molestias officiis porro ipsum error soluta.</p>
                        </div>
                        <div className='intro__feature'>
                            <h3 className='intro__feature-title'>title text</h3>
                            <p className='intro__feature-text'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corrupti eius nesciunt quia accusantium repudiandae earum ex. Vero eos molestias officiis porro ipsum error soluta.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}