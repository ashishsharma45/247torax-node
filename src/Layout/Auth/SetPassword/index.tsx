import React, { memo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import InputGroup from 'react-bootstrap/InputGroup';
import { Formik } from 'formik';
import { useRouter } from 'next/router';
import * as Yup from 'yup';
import Link from 'next/link';

import { REQUEST } from '@/types/interfaces';
import { useRequest, useLoading, useApp } from '@/components/App';
// import LOGO from './Components/Logo';

const LoginSchema = Yup.object().shape({
  password: Yup.string().min(6, 'Too Short!').max(15, 'Too Long!').required('Password is Required'),
  confirmPassword: Yup.string()
    .min(6, 'Too Short!')
    .max(15, 'Too Long!')
    .required('Confirm Password is Required')
    .oneOf([Yup.ref('password')], 'Password Must Match'),
});
function Index() {
  const searchParams = useSearchParams();
  const { state } = useApp();
  const router = useRouter();
  const { request, loading } = useRequest();
  const { ButtonLoader } = useLoading();
  const [passwordType, setPasswordType] = useState(true);
  const [confirmPasswordType, setConfirmPasswordType] = useState(true);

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
                  <h1 className="pink-color">Set Password</h1>
                  <Formik
                    enableReinitialize={true}
                    initialValues={{
                      password: '',
                      confirmPassword: '',
                      token: '',
                    }}
                    validationSchema={LoginSchema}
                    onSubmit={async (values, actions) => {
                      values.token = searchParams.get('token') || '';
                      const req = (await request('SET_PASSWORD', values)) as REQUEST;
                      actions.resetForm();
                      if (req.status) return router.push('/login');
                    }}
                  >
                    {({ handleSubmit, handleChange, values, errors }) => (
                      <Form noValidate onSubmit={handleSubmit}>
                        <div className="form-data">
                          <div className="forms-inputs mb-4">
                            <Row>
                              <Col md={12}>
                                <InputGroup className="mb-3">
                                  <Form.Control
                                    type={passwordType === true ? 'password' : 'text'}
                                    name="password"
                                    placeholder="Password"
                                    onChange={handleChange}
                                    value={values.password}
                                    isInvalid={!!errors.password}
                                  />
                                  <InputGroup.Text>
                                    <i
                                      role="button"
                                      className={passwordType === true ? 'fa fa-eye-slash' : 'fa fa-eye'}
                                      onClick={() => setPasswordType(!passwordType)}
                                    ></i>
                                  </InputGroup.Text>
                                  {errors.password ? (
                                    <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                                  ) : null}
                                </InputGroup>
                              </Col>
                              <Col md={12}>
                                <InputGroup className="mb-3">
                                  <Form.Control
                                    type={confirmPasswordType === true ? 'password' : 'text'}
                                    name="confirmPassword"
                                    placeholder="Confirm Password"
                                    onChange={handleChange}
                                    value={values.confirmPassword}
                                    isInvalid={!!errors.confirmPassword}
                                  />
                                  <InputGroup.Text>
                                    <i
                                      role="button"
                                      className={confirmPasswordType === true ? 'fa fa-eye-slash' : 'fa fa-eye'}
                                      onClick={() => setConfirmPasswordType(!confirmPasswordType)}
                                    ></i>
                                  </InputGroup.Text>
                                  {errors.confirmPassword ? (
                                    <Form.Control.Feedback type="invalid">
                                      {errors.confirmPassword}
                                    </Form.Control.Feedback>
                                  ) : null}
                                </InputGroup>
                              </Col>
                              <Col md={12}>
                                <Button type="submit" className="btn btn-dark btn_primary w-100">
                                  {loading?.SET_PASSWORD_LOADING ? ButtonLoader() : 'Set New Password'}
                                </Button>
                              </Col>
                            </Row>
                          </div>
                        </div>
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
