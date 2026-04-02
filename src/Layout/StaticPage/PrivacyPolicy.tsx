import React, { memo } from 'react';
const privacyItem = [
  {
    desc: `<p>
              Welcome to <a href={'/'}>247torax</a> Ads Posting Website . We value your privacy and are committed
              to protecting your personal information. This Privacy Policy outlines how we collect, use, disclose, and
              safeguard your data. By accessing or using 247torax, you consent to the practices described in this
              policy.
            </p>`,
  },
  {
    desc: `<h4>To whom this policy applies</h4>
            <p>
              This privacy statement applies to individuals (“users” or “you”) who interact with our website, subscribe
              to any of our products, request information, or use the chat support (herein collectively referred to as
              “services”).
            </p>`,
  },
  {
    desc: `<h4>How we collect data?</h4>
            <p>Depending on the services you use, we collect data from one or more of these three sources:</p>`,
  },
  {
    desc: `<h2>1. Data we request</h2>
            <p>
              When you request any of our services, we may ask, store, and process any/all of these data categories:
            </p>
            <ul>
              <li>Your Name</li>
              <li>Your Country</li>
              <li>Your Email Id</li>
              <li>Your Skype Id</li>
              <li>Your Phone Number</li>
              <li>Other information that you choose to share</li>
            </ul>`,
  },
  {
    desc: `<h2>2. Cookies</h2>
            <p>
              Cookies are small files placed on your computer when you first visit our website that helps analyze web
              traffic and tracks you across the web. The collection of this data is based on “implied consent”, i.e we
              assume you agree to our terms of usage unless you explicitly opt-out. You can opt-out by changing your
              browser settings to not accept cookies, browsing in anonymous mode, or by not using our website.
            </p>
            <p>
              We also have on our website links to many third-party services and use third-party tools, the privacy
              policy of which may be different from us and we assume no responsibility for their compliance. The
              third-party tools we use cookies to collect data are:
            </p>
            <p>
              <strong>Google Analytics </strong>It collects data related to the device/browser, IP address and on-site
              activities to measure and report statistics about your interactions on the web. It is used to enhance user
              experience and we do not access your personally identifiable information. To understand how Google
              Analytics handles your data, read their privacy policy.
            </p>
            <p>
              <strong>Hubspot</strong> We use Intercom to provide customer support on our website. While they don’t have
              access to private data you share with our representatives, they may collect additional data that is
              enforced by their privacy policy.
            </p>
            <p>
              <strong>SEMrush</strong> We use SEMrush to anonymously track usage of our website, including your clicks,
              cursor hoovers, scroll depth, and more. We may also record some sessions to anonymously to track your
              behaviour across our platform to help improve the user experience. Read SEMrush’s privacy policy.
            </p>`,
  },
  {
    desc: `<h2>3. External tools</h2>
            <p>
              We also use some tools to collect data about your usage and behaviour beyond our website that include:
            </p>
            <p>
              <strong>MailChimp</strong> Promotional emails we send are tracked to know much traffic they bring on our
              website. We may also track if an individual email is opened by any recipient to calculate click rates and
              improve engagement. We use MailChimp as our email marketing tool and they are governed by their own
              privacy policy.
            </p>
            <p>
              <strong>Social plugins</strong> We have on our website links to many social media platforms for more
              engagement and visibility. Once you click on any of those links to visit any of those platforms, they
              collect, use, and share your data as per their own privacy policies, of which we assume no responsibility.
              We encourage you to check out the privacy policies of the social platform we use: <a href="">Facebook</a>,
              <a href="">Instagram</a>, <a href="">Twitter</a>.
            </p>`,
  },
  {
    desc: `<h4>Why we collect this data?</h4>
            <p>
              The data we collect from these cookies can be personally identifiable or anonymous. We collect this data
              to:
            </p>
            <ul>
              <li>Offer personalized service</li>
              <li>Create a secure platform</li>
              <li>Improve performance</li>
              <li>Statistical analysis</li>
            </ul>`,
  },
  {
    desc: `<h4>How we secure your data?</h4>
            <p>
              The security of your personal data is of utmost importance to us and we take all appropriate measures to
              protect it. There are requisite technical, administrative, and physical barriers in place to ensure your
              data is accessible only to authorized persons or systems. In case we discover a data breach, we
              immediately (within 72 hours) inform the local authorities and affected users.
            </p>`,
  },
  {
    desc: `<h4>How we use your personal data?</h4>
            <p>
              We store and process the data we collect for our legitimate interests and service delivery fully under the
              ambit of law. We use your data:
            </p>
            <ul>
              <li>To provide and maintain our services.</li>
              <li>To improve our services and website experience.</li>
              <li>
                To communicate with you via email, notification, or any other contact information that you have
                provided.
              </li>
              <li>To provide any third-party requisite data that helps enable our services.</li>
              <li>For internal research and management.</li>
              <li>For fraud detection.</li>
              <li>To enforce our terms and conditions.</li>
            </ul>`,
  },
  {
    desc: `<h4>When we share your personal data?</h4>
            <p>We do not share your personal data with any third party whatsoever.</p>`,
  },
  {
    desc: `<h4>How do we protect your information?</h4>
            <p>
              We have strict security procedures covering the storage of your information in order to prevent
              unauthorised access. This means that sometimes we may ask you for proof of identity or for other personal
              information before we can process your call or enquiry further
            </p>
            <ul>
              <li>Your explicit consent is obtained.</li>
              <li>Mandated by law.</li>
              <li>Third-party is a collaborator or a part (subsidiary, parent/sister company) of 247Torax.</li>
              <li>To provide any third-party requisite data that helps enable our services.</li>
            </ul>`,
  },
  {
    desc: `<h4>What you can do?</h4>
            <p>You have full control over what information we store and its subsequent usage. You can choose to:</p>
            <ul>
              <li>
                Unsubscribe from the mailing list and notification preferences to stop receiving such communication.
              </li>
              <li>
                You can choose to not share your information by not filling up the form and not using the chat support.
              </li>
              <li>You can at any time change your consent earlier provided for any specific use of your data.</li>
              <li>
                If you have any questions regarding our privacy policy or data handling practices, we would be glad to
                hear from you at <a href="mailto:247torax@gmail.com">247torax@gmail.com</a>
              </li>
              <li>
                247Torax assures that all the images and content used on our website are 100% genuine. We are strictly
                against using entities that belong to other brands, without fulfilling the licensing needs. However, in
                any case, if you come across an image or content that belongs to you and, you don’t provide your
                consent, please write to us. Our team will get the entity down within 24 working hours.
              </li>
            </ul>`,
  },
];
function Index() {
  return (
    <>
      <section className="terms-page" style={{ backgroundImage: `url(/assets/img/privacy-bg.webp)` }}>
        <div className="container">
          <h2>Privacy Policy</h2>
          <p>Your Privacy, Our Priority: Your Trust Matters!</p>
        </div>
      </section>
      <section className="privacy-content">
        <div className="container">
          {privacyItem.map((item: { desc: string }, index: number) => (
            <div key={index} className="privacy-inner" dangerouslySetInnerHTML={{ __html: item.desc }}></div>
          ))}
        </div>
      </section>
    </>
  );
}

export default memo(Index);
