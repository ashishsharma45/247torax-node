import React, { memo } from 'react';
import { Formik } from 'formik';
import { Button, Col, Form, Row } from 'react-bootstrap';
import * as Yup from 'yup';

import { CONTACT_DATA, REQUEST } from '@/types/interfaces';
import { useRequest, useLoading } from '@/components/App';
import { toastr } from '@/utils/sweetalert';

const validationSchema = Yup.object().shape({
  name: Yup.string().min(3, 'Too Short!').required('Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  subject: Yup.string().min(6, 'Too Short!').required('Subject is required'),
  message: Yup.string().min(50, 'Too Short!').required('Message is required'),
});

function ContactFrom() {
  const { request, loading } = useRequest();
  const { ButtonLoader } = useLoading();
  return (
    <>
      <div className="inner_box">
        <Formik
          enableReinitialize={true}
          initialValues={
            {
              name: '',
              email: '',
              subject: '',
              message: '',
            } as CONTACT_DATA
          }
          validateOnChange={true}
          validateOnBlur={true}
          validationSchema={validationSchema}
          validateOnMount={false}
          onSubmit={async (values, { resetForm }) => {
            const payload = {
              name: values.name,
              email: values.email,
              subject: values.subject,
              message: values.message,
            };
            if (request) {
              const req = (await request('ADD_CONTACT_US', payload)) as REQUEST;
              if (req.status) {
                toastr('Your Query Sent Admin!!', 'success');
                resetForm();
              }
            }
          }}
        >
          {({ handleSubmit, handleReset, handleChange, values, errors, touched }) => (
            <Form noValidate onSubmit={handleSubmit} onReset={handleReset} className="customForm">
              <Row>
                <Col md={12}>
                  <Form.Group className="form-group">
                    <Form.Label htmlFor="name">Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      onChange={handleChange}
                      value={values.name}
                      isInvalid={!!errors.name}
                    />
                    {touched.name && errors.name ? (
                      <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                    ) : null}
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group className="form-group">
                    <Form.Label htmlFor="email">Email</Form.Label>
                    <Form.Control
                      type="text"
                      name="email"
                      onChange={handleChange}
                      value={values.email}
                      isInvalid={!!errors.email}
                    />
                    {touched.email && errors.email ? (
                      <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                    ) : null}
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group className="form-group">
                    <Form.Label htmlFor="subject">Subject</Form.Label>
                    <Form.Control
                      type="text"
                      name="subject"
                      onChange={handleChange}
                      value={values.subject}
                      isInvalid={!!errors.subject}
                    />
                    {touched.subject && errors.subject ? (
                      <Form.Control.Feedback type="invalid">{errors.subject}</Form.Control.Feedback>
                    ) : null}
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group className="form-group">
                    <div className="labeld-row">
                      <Form.Label htmlFor="message">Message *</Form.Label>
                      <span className="span-info">Min. 50 characters</span>
                    </div>
                    <Form.Control
                      name="message"
                      as="textarea"
                      onChange={handleChange}
                      style={{ height: '100px' }}
                      value={values.message}
                      isInvalid={!!errors.message}
                    />
                    {touched.message && errors.message ? (
                      <Form.Control.Feedback type="invalid">{errors.message}</Form.Control.Feedback>
                    ) : null}
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={12}>
                  <div className="form-submit mt-4">
                    <Button type="submit" className={'btn btn_primary'}>
                      {loading?.ADD_CONTACT_US_LOADING ? ButtonLoader() : 'Submit'}
                    </Button>
                  </div>
                </Col>
              </Row>
            </Form>
          )}
        </Formik>
      </div>
    </>
  );
}
export default memo(ContactFrom);
