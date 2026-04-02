/* eslint-disable @next/next/no-img-element */
import { Formik } from 'formik';
import React, { memo, useState } from 'react';
import { Button, Col, Form, InputGroup, Row } from 'react-bootstrap';
import * as Yup from 'yup';

import { useLoading, useRequest } from '@/components/App';
import { REQUEST } from '@/types/interfaces';

const ChangePasswordSchema = Yup.object().shape({
  oldPassword: Yup.string().min(6, 'Too Short!').max(15, 'Too Long!').required('Required'),
  password: Yup.string().min(6, 'Too Short!').max(15, 'Too Long!').required('Required'),
  confirmPassword: Yup.string()
    .min(6, 'Too Short!')
    .max(15, 'Too Long!')
    .required('Required')
    .oneOf([Yup.ref('password')], 'Password Must Match'),
});

function Index() {
  const { request, loading } = useRequest();
  const { ButtonLoader } = useLoading();
  const [passwordType, setPasswordType] = useState(true);
  const [oldPasswordType, setOldPasswordType] = useState(true);
  const [confirmPasswordType, setConfirmPasswordType] = useState(true);

  return (
    <div className={`cmnTable`}>
      <div className="cmnTableHeader">
        <div className="tableHeading row">
          <div className="col-md-12 ">
            <h2>Change Password</h2>
          </div>
        </div>
      </div>

      <Formik
        enableReinitialize={true}
        initialValues={{
          password: '',
          confirmPassword: '',
          oldPassword: '',
        }}
        validationSchema={ChangePasswordSchema}
        onSubmit={async (values, actions) => {
          const res = (await request('CHANGE_PASSWORD', values)) as REQUEST;
          if (res.status) {
            actions.resetForm();
          }
        }}
      >
        {({ handleSubmit, handleChange, values, errors }) => (
          <Form noValidate onSubmit={handleSubmit} className="form-space">
            <Row>
              <Col md={6}>
                <InputGroup className="mb-3">
                  <Form.Control
                    type={oldPasswordType === true ? 'password' : 'text'}
                    name="oldPassword"
                    placeholder="Old Password"
                    onChange={handleChange}
                    value={values.oldPassword}
                    isInvalid={!!errors.oldPassword}
                  />
                  <InputGroup.Text>
                    <i
                      role="button"
                      className={oldPasswordType === true ? 'fa fa-eye-slash' : 'fa fa-eye'}
                      onClick={() => setOldPasswordType(!oldPasswordType)}
                    ></i>
                  </InputGroup.Text>
                  {errors.oldPassword ? (
                    <Form.Control.Feedback type="invalid">{errors.oldPassword}</Form.Control.Feedback>
                  ) : null}
                </InputGroup>
              </Col>
              <Col md={6}>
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
              <Col md={6}>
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
                    <Form.Control.Feedback type="invalid">{errors.confirmPassword}</Form.Control.Feedback>
                  ) : null}
                </InputGroup>
              </Col>
            </Row>
            <Row className="mx-0">
              <Col md={12} className="px-0 mt-3 text-end">
                <Button type="submit" className="customBtn">
                  {loading?.CHANGE_PASSWORD_LOADING ? <ButtonLoader /> : 'Save'}
                </Button>
              </Col>
            </Row>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default memo(Index);
