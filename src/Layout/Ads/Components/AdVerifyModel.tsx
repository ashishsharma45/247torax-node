import React, { memo } from 'react';
import Link from 'next/link';
import { Button } from 'react-bootstrap';
interface PROPS {
  onClose: () => void;
}
function Index(props: PROPS) {
  const hideModal = () => {
    if (props?.onClose) props.onClose();
  };
  return (
    <>
      <ul className="list-group-decimal">
        <li>
          <strong>I'm over 18 years old.</strong>
        </li>
        <li>
          <strong>
            The publication of any ad that refers to sexual services in exchange for money is not allowed.
          </strong>
        </li>
        <li>
          <strong>Uploading pornographic pictures that contains visible genitals is not allowed.</strong>
        </li>
        <li>
          <strong>
            Any user uploading pedopornographic material will be immediately reported to the competent authorities.
          </strong>
        </li>
        <li>
          By placing an ad in 247 Torax,{' '}
          <strong>the User is certifying that he can access to the cointains with full rights,</strong> and he or she is
          also declaring that any person depicted in the uploaded image(s) is of legal age (over 18), and he or she has
          been given consent to publish them in 247 Torax.
        </li>
      </ul>
      <div className="popup-btm-content order-lg-1">
        By clicking the "Accept" button, the User certifies that he or she is <strong>Over 18</strong> and{' '}
        <strong>
          relieves this service providers, owners and creators of <Link href={'/'}>247 Torax</Link> of responsibility
          for the content and for the use of this service.
        </strong>
      </div>
      <div className="d-flex justify-content-between">
        <Link className={'btn btn_primary'} href={'/'}>
          Decline
        </Link>
        <Button type="button" className={'btn btn_primary'} onClick={hideModal}>
          Accept
        </Button>
      </div>
    </>
  );
}
export default memo(Index);
