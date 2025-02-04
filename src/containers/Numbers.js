const Numbers = () => {

    return (
        <div className="numbers-wrapper">
            <div className="numbers-heading">
                <h1>Why Frequent Seat?</h1>
                <p>By evolving with the city, we can shape experiences that truly reflect Miami’s vibrant present and future.</p>
            </div>

            <div className="counters-wrapper">
                <div className="number-item">
                    <h2 className="number">4,500</h2>
                    <p className="description">Attendees indoor impacted</p>
                </div>

                <div className="number-item">
                    <h2 className="number">+40,000</h2>
                    <p className="description">People exposed to outdoor brand experiences</p>
                </div>

                <div className="number-item">
                    <h2 className="number">+40M</h2>
                    <p className="description">Social media impressions</p>
                </div>

            </div>

            <button className="cta-btn">Get Involved</button>
        </div>

    );
};

export default Numbers;