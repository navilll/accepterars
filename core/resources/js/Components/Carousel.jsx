import React from 'react';

const Carousel = ({ id, items, appUrl, dark }) => {

    return (
        <>
            <div
                id={id}
                className={`carousel ${dark ? 'carousel-dark slide carousel-fade' : 'carousel slide'}`}
                data-bs-ride="carousel"
                style={{ width: '250px', height: '250px', overflow: 'hidden' }}
            >
                <div className="carousel-indicators">
                    {items.map((_, index) => (
                        <button
                            key={index}
                            type="button"
                            data-bs-target={`#${id}`}
                            data-bs-slide-to={index}
                            className={index === 0 ? 'active' : ''}
                            aria-current={index === 0 ? 'true' : 'false'}
                            aria-label={`Slide ${index + 1}`}
                        ></button>
                    ))}
                </div>
                <div className="carousel-inner" style={{ width: '100%', height: '100%' }}>
                    {items.map((item, index) => (
                        <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                            <img
                                src={`${appUrl}/assets/img/jobs-attachments/${item.file_name}`}
                                alt={`Slide ${index + 1}`}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                }}
                            />
                        </div>
                    ))}
                </div>
                <a className="carousel-control-prev" href={`#${id}`} role="button" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </a>
                <a className="carousel-control-next" href={`#${id}`} role="button" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </a>
            </div>
        </>
    );
};

export default Carousel;
