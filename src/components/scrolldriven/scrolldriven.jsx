import './scrolldriven.scss';

export default function ScrollDriven() {
    const data = [
        {
            "title": "Lorem ipsum",
            "text": "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quod qui vero eius illo ducimus dolore officiis. Molestias esse non quibusdam unde, dolores amet provident laborum perspiciatis rem incidunt modi! Dignissimos!",
            "subtitle": "Subtitle Text"
        },
        {
            "title": "Dolor sit amet",
            "text": "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quod qui vero eius illo ducimus dolore officiis. Molestias esse non quibusdam unde, dolores amet provident laborum perspiciatis rem incidunt modi! Dignissimos!",
            "subtitle": "Subtitle Text"
        },
        {
            "title": "Consectetur adipisicing elit.",
            "text": "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quod qui vero eius illo ducimus dolore officiis. Molestias esse non quibusdam unde, dolores amet provident laborum perspiciatis rem incidunt modi! Dignissimos!",
            "subtitle": "Subtitle Text"
        },
        {
            "title": "Sit amet, consectetur",
            "text": "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quod qui vero eius illo ducimus dolore officiis. Molestias esse non quibusdam unde, dolores amet provident laborum perspiciatis rem incidunt modi! Dignissimos!",
            "subtitle": "Subtitle Text"
        }
    ]

    return(
        <section className='scroll-driven'>
            <div>
                <div className='scroll-driven__progression'>
                    <div className='scroll-driven__progression-bar' style={{ width: "50%"}}></div>
                </div>
                <div className='scroll-driven__wrapper'>
                    <div className='scroll-driven__content'>
                        <h2>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</h2>
                    </div>
                    <div className='scroll-driven__accordeon'>
                        {data.map((d, index) => (
                            <div key={d.title + index}>
                                <h3>{d.title}</h3>
                                <div>
                                    <p>{d.text}</p>
                                    <span>{d.subtitle}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}