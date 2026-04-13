import { useState } from 'react';
import './hovergallery.scss'
import { motion } from 'motion/react';

const images = ["/src/assets/images/Capture d'écran 2026-04-12 215457.png", "/src/assets/images/Capture d'écran 2026-04-12 215608.png", "/src/assets/images/Capture d'écran 2026-04-12 215457.png", "/src/assets/images/Capture d'écran 2026-04-12 215608.png"];

export default function HoverGallery() {
    const [hovered, setHovered] = useState(0);

    return(
        <div className='hover-gallery'>
            {images.map((source, index) => (
                <motion.div 
                    key={source + index} 
                    className='hover-gallery__item' 
                    onMouseEnter={() => setHovered(index)}
                    layout="position"
                    animate={{
                        flex: hovered === index ? 7 : 1
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 120,
                        damping: 20
                    }}
                >
                    <img src={source} alt="" className='hover-gallery__item-image'/>
                </motion.div>
            ))}
        </div>
    )
}