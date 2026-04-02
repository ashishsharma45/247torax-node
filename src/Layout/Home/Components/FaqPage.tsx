import { memo, useState } from 'react';

const SectionPage = () => {
  const [activeIndex, setActiveIndex] = useState<string>('');

  const handleToggle = (index: string) => {
    setActiveIndex(prevIndex => (prevIndex === index ? '' : index));
  };
  return (
    <section className="find-sec faq-sec">
      <div className="container">
        <div className="title-cls">
          <h2> Frequently Asked Questions About Call Girls & Escorts Services</h2>
        </div>
        <div className="accordion-main">
          <div className="accordion" id="accordionExample">
            <div className="accordion-item">
              <h3 className="accordion-header" id="headingOne">
                <button
                  className={`accordion-button ${activeIndex === 'One' ? '' : ' collapsed'}`}
                  type="button"
                  onClick={() => handleToggle('One')}
                >
                  1. How are Indian escort services available?
                </button>
              </h3>
              <div
                id={`collapseOne`}
                className={`accordion-collapse collapse ${activeIndex === 'One' ? ' show' : ''}`}
                aria-labelledby="headingOne"
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body">
                  <p>
                    An Indian escort service is available with several options as per your choice and preferences. This
                    is in the form of companionship services like independent escorts and agency-based services. If you
                    are looking for the best agency-based services in India consider opting for 247 Torax.
                  </p>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h3 className="accordion-header" id="headingTwo">
                <button
                  className={`accordion-button ${activeIndex === 'Two' ? '' : ' collapsed'}`}
                  type="button"
                  onClick={() => handleToggle('Two')}
                >
                  2. How can I select the best escort call girls?
                </button>
              </h3>
              <div
                id="collapseTwo"
                className={`accordion-collapse collapse ${activeIndex === 'Two' ? ' show' : ''}`}
                aria-labelledby="headingTwo"
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body">
                  <p>
                    You can easily have the option to select the best escort call girls. Several options are available
                    as per the age group, physical appearance, and personality type. Your naughty and loving call girl
                    Indian offers in-call and out-call services. This helps you to have the flexibility to choose the
                    preferred location as per your choice.
                  </p>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h3 className="accordion-header" id="headingThree">
                <button
                  className={`accordion-button ${activeIndex === 'Three' ? '' : ' collapsed'}`}
                  type="button"
                  onClick={() => handleToggle('Three')}
                >
                  3. What services do Indian call girls provide?
                </button>
              </h3>
              <div
                id="collapseThree"
                className={`accordion-collapse collapse ${activeIndex === 'Three' ? ' show' : ''}`}
                aria-labelledby="headingThree"
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body">
                  <p>
                    Indian escort girls offer friendship and sexual services in exchange for money. These services are
                    legal in certain parts of India.
                  </p>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h3 className="accordion-header" id="headingFour">
                <button
                  className={`accordion-button ${activeIndex === 'Four' ? '' : ' collapsed'}`}
                  type="button"
                  onClick={() => handleToggle('Four')}
                >
                  4. How do the offering terms vary for the call girls in India?
                </button>
              </h3>
              <div
                id="collapseFour"
                className={`accordion-collapse collapse ${activeIndex === 'Four' ? ' show' : ''}`}
                aria-labelledby="headingFour"
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body">
                  <p>
                    The services for Indian call girls depend on the terms and conditions of the offer. This is in the
                    form of friendship sexual desires and getting engaged in social events.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default memo(SectionPage);
