import React, { memo } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { Button, Col, Form, Row } from 'react-bootstrap';
import { Formik } from 'formik';
import * as Yup from 'yup';

import { phoneRegExp } from '@/utils/helpers';
import { REQUEST, USER_DATA } from '@/types/interfaces';
import { toastr } from '@/utils/sweetalert';
import { useApp, useLoading, useRequest } from '@/components/App';

const initialValues: USER_DATA = {
  confirm_email: '',
  email: '',
  name: '',
  mobile_number: '',
};
const RegisterSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  confirm_email: Yup.string()
    .email('Invalid email')
    .required('Confirm Email is Required')
    .oneOf([Yup.ref('email')], 'Email Must not Match'),
  mobile_number: Yup.string()
    .trim()
    .matches(phoneRegExp, 'Invalid Mobile Number!')
    .min(9, 'Too Short!')
    .max(11, 'Too Long!')
    .required('Mobile is required'),
});

function Index() {
  const router = useRouter();
  const { state } = useApp();
  const { ButtonLoader } = useLoading();
  const { request } = useRequest();

  return state?.user ? (
    <ButtonLoader color="#ff7350" />
  ) : (
    <>
      <section className="login-wrap">
        <div className="container">
          <div className="login-inner">
            <div className="row">
              <div className="col-md-6 login-img" style={{ backgroundImage: `url(assets/img/login-bg.webp)` }}>
                <div className="login-cont">
                  <h3>ALREADY HAVE AN ACCOUNT?</h3>
                  <div className="login-info">
                    <p>Signup Today and become a part of India's #1 Adult Classified Portal</p>
                    <p>Publish without a confirmation e-mail address (Free)</p>
                    <p>Manage your ads easily (Free)</p>
                  </div>
                  <Link href="/login" className="btn signup-btn clickable">
                    LOGIN HERE
                  </Link>
                </div>
              </div>
              <div className="col-md-6">
                <div className="login-right-panle">
                  <h1 className="pink-color">Sign Up</h1>
                  <Formik
                    enableReinitialize={true}
                    initialValues={initialValues}
                    validateOnChange={true}
                    validateOnBlur={true}
                    validationSchema={RegisterSchema}
                    validateOnMount={false}
                    onSubmit={async (values: USER_DATA, actions) => {
                      const formData: FormData = new FormData();
                      for (const key in values) {
                        formData.append(key, values[key]);
                      }
                      if (request) {
                        const req = (await request('register', formData)) as REQUEST;
                        if (req.status) {
                          toastr('Register Success', 'success');
                          actions.resetForm();
                          return router.push('/');
                        }
                      }
                    }}
                  >
                    {({ handleSubmit, handleReset, handleChange, values, errors }) => (
                      <Form noValidate onSubmit={handleSubmit} onReset={handleReset} className="customForm">
                        <Row>
                          <Col md={12}>
                            <Form.Group className="mb-3">
                              <Form.Label>Name *</Form.Label>
                              <Form.Control
                                type="text"
                                name="name"
                                placeholder="Your name"
                                onChange={handleChange}
                                value={values.name}
                                isInvalid={!!errors.name}
                              />
                              {errors.name ? (
                                <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                              ) : null}
                            </Form.Group>
                          </Col>

                          <Col md={12}>
                            <Form.Group className="mb-3">
                              <Form.Label>Email *</Form.Label>
                              <Form.Control
                                type="email"
                                name="email"
                                placeholder="Your email address"
                                onChange={handleChange}
                                value={values.email}
                                isInvalid={!!errors.email}
                              />
                              {errors.email ? (
                                <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                              ) : null}
                            </Form.Group>
                          </Col>
                          <Col md={12}>
                            <Form.Group className="mb-3">
                              <Form.Label>Confirm Email *</Form.Label>
                              <Form.Control
                                type="email"
                                name="confirm_email"
                                placeholder="Confirm your e-mail"
                                onChange={handleChange}
                                value={values.confirm_email}
                                isInvalid={!!errors.confirm_email}
                              />
                              {errors.confirm_email ? (
                                <Form.Control.Feedback type="invalid">{errors.confirm_email}</Form.Control.Feedback>
                              ) : null}
                            </Form.Group>
                          </Col>
                          <Col md={12}>
                            <Form.Group className="mb-3">
                              <Form.Label>Mobile *</Form.Label>
                              <Form.Control
                                type="text"
                                name="mobile_number"
                                placeholder="Your mobile no."
                                onChange={handleChange}
                                value={values.mobile_number}
                                isInvalid={!!errors.mobile_number}
                              />
                              {errors.mobile_number ? (
                                <Form.Control.Feedback type="invalid">{errors.mobile_number}</Form.Control.Feedback>
                              ) : null}
                            </Form.Group>
                          </Col>
                        </Row>
                        <Row>
                          <Col md={12}>
                            <Button type="submit" className={'btn btn_primary'}>
                              SIGN UP
                            </Button>
                          </Col>
                        </Row>
                      </Form>
                    )}
                  </Formik>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// Index.auth = false;
export default memo(Index);
