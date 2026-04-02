import React, { memo } from 'react';
import { Row, Col, Form, Button } from 'react-bootstrap';
import { Formik } from 'formik';
import * as Yup from 'yup';

import { useRequest, useLoading, useApp } from '@/components/App';
import { REQUEST, PROFILE } from '@/types/interfaces';
import SideMenu from '@/Layout/FrontContainer/Components/SideMenu';
import { phoneRegExp } from '@/utils/helpers';

const ProfilePersonalSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Required'),
  name: Yup.string().trim().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
  mobile_number: Yup.string()
    .trim()
    .matches(phoneRegExp, 'Invalid Phone')
    .min(9, 'Too Short!')
    .max(11, 'Too Long!')
    .required('Required'),
});

function Index() {
  const { request, loading } = useRequest();
  const { state, dispatch } = useApp();
  const { ButtonLoader } = useLoading();

  return (
    <>
      {state?.user ? (
        <section className="my-account-sec">
          <div className="container">
            <Row>
              <SideMenu />
              <Col md={12} lg={10}>
                <div className="account-right">
                  <div className="dashboard-wrap">
                    <div className="email-update">
                      <h3>Update Your Profile</h3>
                      <Formik
                        enableReinitialize={true}
                        initialValues={
                          {
                            email: state?.user?.email || '',
                            name: state?.user?.name || '',
                            mobile_number: state?.user?.mobile_number || '',
                          } as PROFILE
                        }
                        validationSchema={ProfilePersonalSchema}
                        onSubmit={async values => {
                          const res = (await request('updateUser', values)) as REQUEST;
                          if (res?.status) {
                            dispatch({ user: res.data });
                          }
                        }}
                      >
                        {({ handleSubmit, handleChange, values, errors }) => (
                          <Form noValidate onSubmit={handleSubmit}>
                            <Row>
                              <Col md={6}>
                                <Form.Group className="mb-3">
                                  <Form.Control
                                    type="text"
                                    name="name"
                                    placeholder="Your Name"
                                    onChange={handleChange}
                                    value={values.name}
                                    isInvalid={!!errors.name}
                                  />
                                  {errors?.name ? (
                                    <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                                  ) : null}
                                </Form.Group>
                              </Col>
                              <Col md={6}>
                                <Form.Group className="mb-3">
                                  <Form.Control
                                    type="text"
                                    name="mobile_number"
                                    placeholder="Your Mobile No"
                                    onChange={handleChange}
                                    value={values.mobile_number}
                                    isInvalid={!!errors.mobile_number}
                                  />
                                  {errors?.mobile_number ? (
                                    <Form.Control.Feedback type="invalid">{errors.mobile_number}</Form.Control.Feedback>
                                  ) : null}
                                </Form.Group>
                              </Col>
                              <Col md={12}>
                                <Form.Group className="mb-3">
                                  <Form.Control
                                    type="text"
                                    name="email"
                                    placeholder="Your Email Address"
                                    onChange={handleChange}
                                    value={values.email}
                                    isInvalid={!!errors.email}
                                  />
                                  {errors?.email ? (
                                    <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                                  ) : null}
                                </Form.Group>
                              </Col>
                              <div className="col-12">
                                <div className="submit-btn">
                                  <Button type="submit" className="btn btn_primary">
                                    {loading?.updateUser_LOADING ? <ButtonLoader /> : 'Update'}
                                  </Button>
                                </div>
                              </div>
                            </Row>
                          </Form>
                        )}
                      </Formik>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </section>
      ) : (
        <ButtonLoader color="#ff7350" />
      )}
    </>
  );
}

export default memo(Index);
