import React, { memo } from 'react';
import Link from 'next/link';

const cityData = [
  {
    cityName: 'Call Girls Bangalore',
    link: '/escorts/bangalore',
    imageLink: 'assets/img/banglore.webp',
    description: 'Hire Call Girls & Escorts',
  },
  {
    cityName: 'Call Girls Jaipur',
    link: '/escorts/jaipur',
    imageLink: 'assets/img/jaipur.webp',
    description: 'Hire Call Girls & Escorts',
  },
  {
    cityName: 'Call Girls Pune',
    link: '/escorts/pune',
    imageLink: 'assets/img/pune.webp',
    description: 'Hire Call Girls & Escorts',
  },
  {
    cityName: 'Call Girls Mumbai',
    link: '/escorts/mumbai',
    imageLink: 'assets/img/mumbai.webp',
    description: 'Hire Call Girls & Escorts',
  },
  {
    cityName: 'Call Girls Chennai',
    link: '/escorts/Chennai',
    imageLink: 'assets/img/chennai.webp',
    description: 'Hire Call Girls & Escorts',
  },
  {
    cityName: 'Call Girls Hyderabad',
    link: '/escorts/Hyderabad',
    imageLink: 'assets/img/hyderabad.webp',
    description: 'Hire Call Girls & Escorts',
  },
  {
    cityName: 'Call Girls Udaipur',
    link: '/escorts/udaipur',
    imageLink: 'assets/img/udaipur.webp',
    description: 'Hire Call Girls & Escorts',
  },
];

function SliderPage() {
  return (
    <>
      <div className="top-city">
        <div className="container">
          <h2>Top Cities for Indian Call Girls and Escort Services</h2>
          <div className="row">
            {cityData.map((item: any, index: number) => (
              <div key={index} className="col-lg-3 col-md-4 ">
                <div className="top-single-city">
                  <Link href={item.link}>
                    <div className="city-img">
                      <img loading="lazy" src={item.imageLink} alt={item.cityName} />
                      <div className="city-cont">
                        <div className="city-name">
                          <h3>{item.cityName} </h3>
                        </div>
                        <div className="hire-cg-wrap">
                          <p>{item.description} </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default memo(SliderPage);
