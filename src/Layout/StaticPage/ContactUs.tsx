import React, { memo } from 'react';
import Link from 'next/link';

import ContactFrom from './ContactFrom';

function Index() {
  return (
    <>
      <div className="contact-us-sec">
        <div className="container">
          <h2>Contact Us</h2>
          <div className="contact_content">
            <div className="row">
              <div className="col-lg-6 col-md-7 col-lg-8">
                <ContactFrom />
              </div>
              <div className="col-sm-6 col-md-5 col-lg-4">
                <div className="contact_detail_section">
                  <h4>Contact Info</h4>
                  <p>
                    Have questions or feedback? We're here to help! Reach out to our support team at 247torax@gmail.com.
                    Your input is important to us, and we'll respond without delay to assist you with your ads posting
                    needs. Thank you for choosing <Link href={'/'}>247torax</Link>!
                  </p>
                  <ul>
                    <li>
                      <Link href="mailto:247torax@gmail.com">
                        <figure className="icon_box">
                          <i className="fa fa-envelope" aria-hidden="true"></i>
                        </figure>
                        247torax@gmail.com
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default memo(Index);
