import React, { memo, useState, useMemo, useCallback, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Button, Col, Form, Row } from 'react-bootstrap';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { Steps, useSteps } from 'react-step-builder';
import Link from 'next/link';

import CustomAutomplete from '@/components/Default/Autocomplete';
import Modal from '@/components/Default/Modal';
import { ADS_DATA, REQUEST } from '@/types/interfaces';
import { useApp, useLoading, useRequest } from '@/components/App';
import settings from '@/settings.js';
import { useCommonReducer } from '@/components/App/reducer';
import { phoneRegExp, formatTime } from '@/utils/helpers';
import { toastr } from '@/utils/sweetalert';
import { api } from '@/utils/axiosInterceptor';

import AdVerifyModel from './AdVerifyModel';
import StepsProgress from './StepsProgress';

declare global {
  interface Window {
    Razorpay?: any;
  }
}

const FirstRegisterSchema = Yup.object().shape({
  category: Yup.string().required('Please select category'),
  city: Yup.string().required('Please select city'),
  title: Yup.string().min(6, 'Too Short!').max(255, 'Too Long!').required('Title is required'),
  description: Yup.string().min(50, 'Too Short!').required('Description is required'),
  postal_code: Yup.string().trim().min(6, 'Too Short!').max(6, 'Too Long!'),
  contact_no: Yup.string()
    .trim()
    .matches(phoneRegExp, 'Invalid Contact Number!')
    .min(10, 'Too Short!')
    .max(10, 'Too Long!')
    .required('Contact Number is required'),
  contact_age: Yup.number().min(1).max(90).required('Required'),
  contact_email: Yup.string().email('Invalid email').required('Email is required'),
});

const ThirdRegisterSchema = Yup.object().shape({
  topupsId: Yup.string().required('Please Select Topups'),
  timing: Yup.array().of(Yup.string().required('Please Select TimeSlot')),
});

function Index() {
  const router = useRouter();
  const { request, loading } = useRequest();
  const { state } = useApp();
  const { ButtonLoader } = useLoading();
  const { state: globalState, dispatch: globalDispatch } = useCommonReducer();
  const { next, total, current, jump } = useSteps();
  const [show, setShow] = useState<boolean>(false);
  const [fileData, setFileData] = useState<{ fileData: any; preView: any; rotation: number }[]>([]);
  const queryData = useMemo(() => {
    return router.query;
  }, [router.query]);

  const validationSchema = useMemo(() => {
    switch (current) {
      case 1:
        return FirstRegisterSchema;
      case 3:
        return queryData?.type == 'free' && ThirdRegisterSchema;
    }
  }, [current, queryData?.type]);
  const getTopups = useCallback(async () => {
    const payload: any = {};
    const res = (await request('getTopups', payload)) as REQUEST;
    if (res?.data) {
      const resData: any = res.data;
      globalDispatch({
        ...resData,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const handleFileChange = (event: any) => {
    const ImagesArray = Object.entries(event.target.files).map((e: any) => {
      return {
        fileData: e[1],
        preView: URL.createObjectURL(e[1]),
        rotation: 0,
      };
    });
    if (ImagesArray.length + fileData.length < 6) {
      setFileData([...fileData, ...ImagesArray]);
    } else {
      toastr('Only upload 6 image?', 'error');
    }
  };

  function handleImageDrop(event: any) {
    event.preventDefault();
    const droppedFile = event.dataTransfer.files;
    const ImagesArray = Object.entries(droppedFile).map((e: any) => {
      return {
        fileData: e[1],
        preView: URL.createObjectURL(e[1]),
        rotation: 0,
      };
    });

    if (ImagesArray.length + fileData.length < 6) {
      setFileData([...fileData, ...ImagesArray]);
    } else {
      toastr('Only upload 6 image?', 'error');
    }
  }

  function handleDragOver(event: React.DragEvent<HTMLLabelElement>) {
    event.preventDefault();
  }
  function deleteImage(key: number) {
    const s = fileData.filter((item, index) => index !== key);
    setFileData(s);
  }
  function rotate(key: number) {
    const updatedFiles = [...fileData]; // Create a copy of the files array
    let newRotation = updatedFiles[key].rotation + 90;
    if (newRotation >= 360) {
      newRotation -= 360; // Fix: Should be "-=" to subtract 360
    }
    updatedFiles[key].rotation = newRotation;
    setFileData(updatedFiles);
  }

  const filePreview = useMemo(() => {
    return (
      <>
        {fileData?.map((file: { fileData: any; preView: any; rotation: number }, key: number) => (
          <div key={key} className="img-upload-grid">
            <div className="up-img-inner-box img-inserted">
              <label className="card w-100 mb-0">
                <div className="img-preview-label no-drag"></div>
                <div className="image-overlay-item-wrap">
                  <span className="delete-img" onClick={() => deleteImage(key)}>
                    <i className="fa fa-times" aria-hidden="true"></i>
                  </span>
                  <span className="rotate-img" onClick={() => rotate(key)}>
                    <i className="fa fa-undo" aria-hidden="true"></i>
                  </span>
                </div>
                <img
                  loading="lazy"
                  src={file.preView}
                  style={{ transform: `rotate(${file.rotation}deg)` }}
                  className="uploaded-img pic-view_3412175"
                  id="pic-view"
                  alt="Image Preview"
                />
              </label>
            </div>
          </div>
        ))}
      </>
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fileData]);

  const registerFormSubmit = async (values: ADS_DATA) => {
    const formData: FormData = new FormData();
    for (const key in values) {
      formData.append(key, values[key]);
    }
    for (const key in fileData) {
      formData.append('images', fileData[key].fileData);
    }
    if (values.type == 'free') {
      if (request) {
        const req = (await request('addAds', formData)) as REQUEST;
        if (req && req.status) {
          return true;
        } else {
          toastr('Something error Please Contact Admin.', 'error');
          return false;
        }
      }
    } else {
      await makePayment(values, formData);
    }
  };
  const makePayment = async (values: ADS_DATA, formData: FormData) => {
    const registerChargerFees = values.price;

    const res = (await request('razorpayOrders', {
      amount: registerChargerFees,
      topupsId: values.topupsId,
      type: 'topups',
    })) as REQUEST;
    if (!res) {
      toastr('Server error. Are you online?', 'error');
      return;
    }
    const result = res.data as any;

    const options = {
      key: process.env.RAZORPAY_KEY, // Enter the Key ID generated from the Dashboard
      name: process.env.COMPANY_NAME,
      currency: result.currency,
      amount: result.amount,
      order_id: result.id,
      description: 'Thankyou for your test donation',
      image: '/assets/img/logo.webp',
      handler: async function (response: any) {
        formData.append('receipt', result.receipt);
        formData.append('razorpay_payment_id', response.razorpay_payment_id);
        formData.append('razorpay_order_id', response.razorpay_order_id);
        formData.append('razorpay_signature', response.razorpay_signature);
        if (request) {
          const req = (await request('addAds', formData)) as REQUEST;
          if (req && req.status) {
            next();
          } else {
            toastr('Something error Please Contact Admin.', 'error');
            return;
          }
        }
      },
      prefill: {
        name: state.user.name,
        email: state.user.email,
        contact: state.user.mobile_number,
      },
    };
    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  const handleOpen = () => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 1000);
    return () => clearTimeout(timer);
  };
  const closeModal = () => {
    setShow(false);
  };
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    getTopups();
    handleOpen();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const isLoading = useMemo(() => loading?.addAds_LOADING, [loading]);
  return (
    <>
      {state?.user ? (
        <>
          <section className="post-ads-wrap">
            <div className="container">
              <div className="title-cls">
                <h2>Publish for free in just a few steps!</h2>
              </div>
              <StepsProgress current={current} type={queryData.type as string}></StepsProgress>
              <div className="progress-bar-cont">
                <Formik
                  initialValues={
                    {
                      category: '',
                      city: '',
                      postal_code: '',
                      area: '',
                      address: '',
                      extra_title: '',
                      title: '',
                      description: '',
                      price: '',
                      contact_no: '',
                      contact_age: '',
                      contact_email: state.user.email ?? '',
                      terms_and_conditions: false,
                      topupsId: '',
                      timing: [],
                      is_call: false,
                      is_whatsapp: false,
                      ads_images: [],
                      type: queryData.type == 'free' ? 'free' : 'paid',
                    } as ADS_DATA
                  }
                  validateOnChange={true}
                  validateOnBlur={true}
                  validationSchema={validationSchema}
                  validateOnMount={true}
                  onSubmit={registerFormSubmit}
                >
                  {({ handleSubmit, handleReset, handleChange, values, errors, setFieldValue, validateForm }) => {
                    return (
                      <Form noValidate onSubmit={handleSubmit} onReset={handleReset} className="customForm">
                        <div className="progress-cont-inner">
                          <div className="personal-cont">
                            <div className="steps_wrapper">
                              <Steps>
                                <div className="step">
                                  <div className="form-layout-wrapper">
                                    <Row>
                                      <Col md={6}>
                                        <Form.Group className="form-group">
                                          <Form.Label>Category *</Form.Label>
                                          <Form.Select
                                            onChange={handleChange}
                                            name={`category`}
                                            className="form-control browser-default custom-select-s"
                                            value={values.category}
                                            isInvalid={!!errors.category}
                                          >
                                            <option>Select Category</option>
                                            <option value={'escorts'}>Escorts ( Call Girl )</option>
                                          </Form.Select>
                                          {errors.category ? (
                                            <Form.Control.Feedback type="invalid">
                                              {errors.category}
                                            </Form.Control.Feedback>
                                          ) : null}
                                        </Form.Group>
                                      </Col>
                                      <Col md={6}>
                                        <Form.Group className="form-group">
                                          <CustomAutomplete
                                            label={'City'}
                                            type="text"
                                            loading={false}
                                            clearOption={() => {
                                              setFieldValue('city', '');
                                            }}
                                            name={'city'}
                                            onSelect={(e, val) => {
                                              const label = val.label as string;
                                              setFieldValue('city', label.replace(' ', '-').toLowerCase());
                                              return label;
                                            }}
                                            filter={true} //If not remote
                                            value={
                                              values.city
                                                ? settings?.city.find(
                                                    vl => vl.label.replace(' ', '-').toLowerCase() === values.city,
                                                  )?.label || ''
                                                : ''
                                            }
                                            data={settings?.city}
                                            filterfrom={val => val.label as string}
                                            getvalue={val => val.label as string}
                                            placeholder={''}
                                          />
                                          {errors.city ? (
                                            <Form.Control.Feedback type="invalid">{errors.city}</Form.Control.Feedback>
                                          ) : null}
                                        </Form.Group>
                                      </Col>
                                    </Row>
                                    <Row>
                                      <Col md={3}>
                                        <Form.Group className="form-group">
                                          <Form.Label htmlFor="postal_code">Zip Code</Form.Label>
                                          <Form.Control
                                            type="text"
                                            name="postal_code"
                                            onChange={handleChange}
                                            value={values.postal_code}
                                            isInvalid={!!errors.postal_code}
                                          />
                                        </Form.Group>
                                      </Col>
                                      <Col md={9}>
                                        <Form.Group className="form-group">
                                          <div className="labeld-row">
                                            <Form.Label htmlFor="area">Area / District / Neighborhood</Form.Label>
                                          </div>
                                          <Form.Control
                                            type="text"
                                            name="area"
                                            onChange={handleChange}
                                            value={values.area}
                                            isInvalid={!!errors.area}
                                          />
                                        </Form.Group>
                                      </Col>
                                    </Row>
                                    <Row>
                                      <Col md={12}>
                                        <Form.Group className="form-group">
                                          <Form.Label htmlFor="address">Address</Form.Label>
                                          <Form.Control
                                            type="text"
                                            name="address"
                                            onChange={handleChange}
                                            value={values.address}
                                            isInvalid={!!errors.address}
                                          />
                                        </Form.Group>
                                      </Col>
                                      <Col md={12}>
                                        <Form.Group className="form-group">
                                          <div className="labeld-row">
                                            <Form.Label htmlFor="title">Title *</Form.Label>
                                            <span className="span-info">Min. 5 characters</span>
                                          </div>
                                          <Form.Control
                                            type="text"
                                            name="title"
                                            onChange={handleChange}
                                            value={values.title}
                                            isInvalid={!!errors.title}
                                          />
                                          {errors.title ? (
                                            <Form.Control.Feedback type="invalid">{errors.title}</Form.Control.Feedback>
                                          ) : null}
                                        </Form.Group>
                                      </Col>
                                      <Col md={12}>
                                        <Form.Group className="form-group">
                                          <div className="labeld-row">
                                            <Form.Label htmlFor="description">Text *</Form.Label>
                                            <span className="span-info">Min. 50 characters</span>
                                          </div>
                                          <Form.Control
                                            name="description"
                                            as="textarea"
                                            onChange={handleChange}
                                            style={{ height: '100px' }}
                                            value={values.description}
                                            isInvalid={!!errors.description}
                                          />
                                          {errors.description ? (
                                            <Form.Control.Feedback type="invalid">
                                              {errors.description}
                                            </Form.Control.Feedback>
                                          ) : null}
                                        </Form.Group>
                                      </Col>
                                    </Row>
                                  </div>
                                  <div className="postaddetails-form">
                                    <h3 className="postaddetails pink-bold">POST AD DETAILS</h3>
                                    <div className="my-search-form">
                                      <Row>
                                        <Col md={4}>
                                          <Form.Group className="mb-3">
                                            <Form.Label>Telephone Contact *</Form.Label>
                                            <Form.Control
                                              type="text"
                                              name="contact_no"
                                              onChange={handleChange}
                                              value={values.contact_no}
                                              isInvalid={!!errors.contact_no}
                                            />
                                            {errors.contact_no ? (
                                              <Form.Control.Feedback type="invalid">
                                                {errors.contact_no}
                                              </Form.Control.Feedback>
                                            ) : null}
                                          </Form.Group>
                                        </Col>
                                        <Col md={3}>
                                          <Form.Group className="mb-3">
                                            <Form.Label>Age *</Form.Label>
                                            <Form.Control
                                              type="number"
                                              name="contact_age"
                                              onChange={handleChange}
                                              value={values.contact_age}
                                              isInvalid={!!errors.contact_age}
                                            />
                                            {errors.contact_age ? (
                                              <Form.Control.Feedback type="invalid">
                                                {errors.contact_age}
                                              </Form.Control.Feedback>
                                            ) : null}
                                          </Form.Group>
                                        </Col>
                                        <Col md={4}>
                                          <Form.Group className="mb-3">
                                            <Form.Label>Email *</Form.Label>
                                            <Form.Control
                                              type="email"
                                              name="contact_email"
                                              onChange={handleChange}
                                              value={values.contact_email}
                                              isInvalid={!!errors.contact_email}
                                            />
                                            {errors.contact_email ? (
                                              <Form.Control.Feedback type="invalid">
                                                {errors.contact_email}
                                              </Form.Control.Feedback>
                                            ) : null}
                                          </Form.Group>
                                        </Col>
                                      </Row>
                                      <Row>
                                        <Col xs={6} sm={6} md={2}>
                                          <Form.Group className="mb-3">
                                            <div className="custom-checkbox">
                                              <Form.Check
                                                type="checkbox"
                                                name="is_call"
                                                onChange={handleChange}
                                                checked={values.is_call ? true : false}
                                                id="custom-checkbox"
                                                label="Call"
                                              />
                                              <img loading="lazy" src="/assets/img/phone.webp" alt="phone" />
                                            </div>
                                          </Form.Group>
                                        </Col>
                                        <Col xs={6} sm={6} md={2}>
                                          <Form.Group className="mb-3">
                                            <div className="custom-checkbox">
                                              <Form.Check
                                                type="checkbox"
                                                name="is_whatsapp"
                                                onChange={handleChange}
                                                checked={values.is_whatsapp ? true : false}
                                                id="custom-checkbox"
                                                label="Whatsapp"
                                              />
                                              <img
                                                loading="lazy"
                                                src="/assets/img/whatsapp.webp"
                                                className="whatsapp-img"
                                                alt="whatsapp"
                                              />
                                            </div>
                                          </Form.Group>
                                        </Col>
                                      </Row>
                                    </div>
                                  </div>
                                  <div className="form-group checkbox my-chekbox">
                                    <label>
                                      <Form.Check
                                        type={'checkbox'}
                                        id={`Terms_and_Conditions`}
                                        name="terms_and_conditions"
                                        onChange={handleChange}
                                        checked={values.terms_and_conditions ? true : false}
                                        isInvalid={!!errors.terms_and_conditions}
                                      />
                                      <span className="text-strong danger text-danger"></span>
                                      <p>
                                        I have read the {values.terms_and_conditions}
                                        <a title="Terms and Conditions of use" href="#" target="_blank" rel="noopener">
                                          Terms and Conditions of use
                                        </a>
                                        and
                                        <a title="Privacy Policy" href="#" target="_blank" rel="noopener">
                                          Privacy Policy
                                        </a>
                                        and I consent the processing of my personal data for the purposes related to the
                                        provision of the web service.
                                      </p>
                                    </label>
                                  </div>
                                </div>
                                <div className="step">
                                  <Row>
                                    <div className="photos-sec mb-3">
                                      <div className="photo-tit">
                                        <h4>Staring Today Your Pictures</h4>
                                        <h3>100% Verified BY 247Torax</h3>
                                      </div>
                                      <div className="images-row-items">
                                        {filePreview}
                                        <div className="up-img-row">
                                          <label
                                            onDrop={handleImageDrop}
                                            onDragOver={handleDragOver}
                                            className="file-upload-inner"
                                            htmlFor="banner-upload-settings"
                                          >
                                            <div className="img-default-col removebox">
                                              <div className="img-v-center">
                                                <p>
                                                  YOU CAN UPLOAD UP TO <span className="imgcount">6</span> PICTURES
                                                </p>
                                                <input
                                                  accept=".jpg, .jpeg, .png, .gif"
                                                  onChange={handleFileChange}
                                                  type="file"
                                                  multiple
                                                  id="banner-upload-settings"
                                                  hidden
                                                />
                                                <p className="cam-icon">
                                                  <i className="fa fa-camera" aria-hidden="true"></i>
                                                </p>
                                                <p className="img-drag-drop">
                                                  Drag the picture here or click to select them
                                                </p>
                                              </div>
                                            </div>
                                          </label>
                                        </div>
                                      </div>
                                    </div>
                                  </Row>
                                </div>
                                {queryData?.type == 'paid' ? (
                                  <div className="step">
                                    <Row>
                                      <div className="plan-sec">
                                        <div className="panelar">
                                          <h4>
                                            <strong>Top ad</strong>
                                          </h4>
                                          <p>
                                            Put your ad
                                            <small>
                                              <strong>
                                                <i>(Ad ID: ads1692506253)</i>
                                              </strong>
                                            </small>
                                            on the top whenever you want!
                                          </p>
                                          <div className={errors.topupsId ? 'row is-invalid' : 'row'}>
                                            {globalState.topups?.map((topup: any, key: number) => (
                                              <div
                                                key={key}
                                                className={
                                                  values.topupsId == topup.id
                                                    ? 'col-md-4 services-items product_box selected'
                                                    : 'col-md-4 services-items product_box'
                                                }
                                                onClick={() => {
                                                  setFieldValue('topupsId', topup.id);
                                                  setFieldValue('price', topup.discount_price);
                                                  setFieldValue('is_full', topup.is_full);
                                                }}
                                              >
                                                <div className="services-circle-outer">
                                                  <div className="services-circle-inner">
                                                    <span>
                                                      {topup.tops}x{topup.days}
                                                    </span>
                                                  </div>
                                                </div>
                                                <div className="services-content">
                                                  <div className="plan-listing-with-img text-cente">
                                                    <input
                                                      type="radio"
                                                      id="radio-7"
                                                      name="topupsId"
                                                      value={values.topupsId}
                                                      defaultChecked={topup.id === values.topupsId}
                                                    />
                                                    <i className="fa fa-check" aria-hidden="true"></i>
                                                    <label htmlFor={`radio-${values.topupsId}`}>
                                                      <div className="plan-content-cont">
                                                        <div className="pro_item_desc">
                                                          <p>{topup.title}</p>
                                                        </div>
                                                        <div className="price-offer-tag">
                                                          <h3>
                                                            ₹ {topup.discount_price}
                                                            <span className="line-through"> ₹ {topup.price}</span>
                                                          </h3>
                                                          <p> {topup.discount_percent}% off</p>
                                                        </div>
                                                      </div>
                                                    </label>
                                                  </div>
                                                  {topup.is_full == '1' ? (
                                                    <div className="credits-items">
                                                      <span className="credit-title">Full Days</span>
                                                    </div>
                                                  ) : null}
                                                </div>
                                              </div>
                                            ))}
                                          </div>
                                        </div>
                                      </div>
                                    </Row>
                                    {values.is_full == '1' ||
                                      (values.topupsId && (
                                        <Row>
                                          <div className="schedule-row">
                                            <div id="select_time_range">
                                              <div className="time_day">
                                                <ul className="schedule-listing">
                                                  {globalState.timeArray?.map(
                                                    (
                                                      item: {
                                                        id: number;
                                                        startTime: string;
                                                        endTime: string;
                                                      },
                                                      index: number,
                                                    ) => (
                                                      <li
                                                        key={index}
                                                        className={`selectdiv ${
                                                          values.timing.includes(item.id) ? 'selected' : ''
                                                        }`}
                                                        onClick={() => {
                                                          // Update the selected property of the clicked item
                                                          const isSelected = values.timing.includes(item.id);
                                                          let updatedTimeSlots;
                                                          if (isSelected) {
                                                            updatedTimeSlots = values.timing.filter(
                                                              (id: number) => id !== item.id,
                                                            );
                                                          } else {
                                                            const topIds = globalState.topups.filter(
                                                              (topup: any) => topup.id === values.topupsId,
                                                            );
                                                            if (values.timing.length == topIds[0].tops) {
                                                              return;
                                                            }
                                                            updatedTimeSlots = [...values.timing, item.id];
                                                          }
                                                          setFieldValue('timing', updatedTimeSlots);
                                                        }}
                                                      >
                                                        <input
                                                          type="checked"
                                                          className="select_time_data"
                                                          name="time_slot_id"
                                                          defaultChecked={values.timing.includes(item.id)}
                                                          onChange={handleChange}
                                                        />
                                                        <span className="schedule-time">
                                                          {formatTime(item.startTime)} - {formatTime(item.endTime)}
                                                        </span>
                                                        <span className="schedule-tick">
                                                          <i className="fa fa-check" aria-hidden="true"></i>
                                                        </span>
                                                      </li>
                                                    ),
                                                  )}
                                                </ul>
                                              </div>
                                            </div>
                                          </div>
                                        </Row>
                                      ))}
                                  </div>
                                ) : (
                                  <></>
                                )}
                                <div className="step">
                                  <Row>
                                    <div className="thankyou-page">
                                      <span className="CheckIcon">
                                        <i className="fa fa-check" aria-hidden="true"></i>
                                      </span>
                                      <h3>Thank You</h3>
                                      <p>
                                        Thank you for choosing 247torax, your escort services ads posting partner. Your
                                        trust in our platform means the world to us. We're here 24 hours to assist you.
                                        Explore, post, and connect with confidence. Your journey with 247torax has just
                                        begun, and we're excited to have you on board!
                                      </p>
                                      <Link className="btn btn_primary" href={'/'}>
                                        Return Home
                                      </Link>
                                    </div>
                                    <Col md={12}></Col>
                                    <Col md={12}></Col>
                                  </Row>
                                </div>
                              </Steps>
                              <Row>
                                <Col md={12}>
                                  <div className="d-flex justify-content-between navigation">
                                    {(values.timing.length !== 0 || values.is_full == '1') && values.topupsId ? (
                                      <Button
                                        type="button"
                                        onClick={() => registerFormSubmit(values)}
                                        className={current === total ? 'btn btn_primary d-none' : 'btn btn_primary'}
                                      >
                                        {isLoading ? ButtonLoader() : `Pay Now ( ₹ ${values.price} )`}
                                      </Button>
                                    ) : (
                                      <Button
                                        disabled={Boolean(Object.keys(errors).length)}
                                        type="button"
                                        className={current === total ? 'btn btn_primary d-none' : 'btn btn_primary'}
                                        onClick={async () => {
                                          const checkValidity: any = await validateForm();
                                          if (checkValidity?.topupsId) {
                                            toastr(checkValidity?.topupsId, 'error');
                                          }
                                          if (current == 3 && values.timing.length === 0) {
                                            toastr('Please Select At least one time slot !!', 'error');
                                            return;
                                          }
                                          if (Object.keys(checkValidity).length === 0) {
                                            if (current == 2 && queryData.type == 'free') {
                                              if (await registerFormSubmit(values)) {
                                                jump(4);
                                              }
                                            } else {
                                              next();
                                            }
                                          }
                                        }}
                                      >
                                        {isLoading ? ButtonLoader() : 'Continue'}
                                      </Button>
                                    )}
                                  </div>
                                </Col>
                              </Row>
                            </div>
                          </div>
                        </div>
                      </Form>
                    );
                  }}
                </Formik>
              </div>
            </div>
          </section>
          <Modal
            id="Verify Model"
            title="PLEASE READ THE FOLLOWING NOTICE BEFORE YOU CONTINUE"
            size="lg"
            show={show}
            onClose={() => closeModal()}
          >
            <AdVerifyModel onClose={closeModal} />
          </Modal>
        </>
      ) : (
        <ButtonLoader color="#ff7350" />
      )}
    </>
  );
}

// Index.auth = false;
export default memo(Index);
