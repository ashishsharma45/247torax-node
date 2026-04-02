import React, { memo } from 'react';
import Form from 'react-bootstrap/Form';
import { Button } from 'react-bootstrap';
import { Formik } from 'formik';
import { useRouter } from 'next/router';
import * as Yup from 'yup';

import { REQUEST } from '@/types/interfaces';
import { useRequest, useLoading } from '@/components/App';

const ForgotPasswordSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is Required'),
});

function Index() {
  const router = useRouter();
  const { request, loading } = useRequest();
  const { ButtonLoader } = useLoading();

  return (
    <>
      <div className="login-right-panle">
        <h1 className="pink-color">Forgot Password</h1>
        <Formik
          enableReinitialize={true}
          initialValues={{
            email: '',
          }}
          validateOnChange={true}
          validateOnBlur={true}
          validationSchema={ForgotPasswordSchema}
          onSubmit={async (values: { email: string }) => {
            const req = (await request('forgotPassword', values)) as REQUEST;
            if (req.status) {
              return router.push('/login');
            }
          }}
        >
          {({ handleSubmit, handleChange, values, errors, touched }) => (
            <Form noValidate onSubmit={handleSubmit}>
              <div className="form-data">
                <div className="forms-inputs mb-4">
                  <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Your email address</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Your email address"
                      onChange={handleChange}
                      value={values.email}
                      isInvalid={!!errors.email}
                    />
                    {errors.email && touched.email ? (
                      <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                    ) : null}
                  </Form.Group>
                </div>

                <div className="text-end">
                  <Button type="submit" className="btn btn-dark btn_primary">
                    {loading?.forgotPassword_LOADING ? ButtonLoader() : 'Verify Email'}
                  </Button>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </>
  );
}

// Index.auth = false;
export default memo(Index);
