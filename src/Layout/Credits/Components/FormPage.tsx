import { Formik } from 'formik';
import { useRouter } from 'next/router';
import React from 'react';
import { Button, Col, Form, Row } from 'react-bootstrap';
import * as Yup from 'yup';

import { useLoading, useRequest } from '@/components/App';
import styles from '@/styles/Components/Address/Address.module.scss';
import { CREDITS_PROPS, REQUEST } from '@/types/interfaces';
import { commonStringValidator } from '@/utils/helpers';

const FormikSchema = Yup.object().shape({
  current_credits: Yup.number().min(1).required('Total Credits is required'),
  free_credits: Yup.number().min(0).required('Free Credits is required'),
  price: commonStringValidator,
  discount_price: Yup.number()
    .min(0)
    .test('is-less-than-price', 'Discount price must be less than the regular price', function (value) {
      const price: number = this.resolve(Yup.ref('price'));
      return value === undefined || value <= price;
    }),
});

function FormPage(props: CREDITS_PROPS) {
  const router = useRouter();
  const { request, loading } = useRequest();
  const { ButtonLoader } = useLoading();
  const { state } = props;

  return (
    <Formik
      enableReinitialize={true}
      initialValues={{
        current_credits: (state?.detail?.current_credits || '') as string,
        free_credits: (state?.detail?.free_credits || '') as string,
        price: (state?.detail?.price || '') as string,
        discount_price: (state?.detail?.discount_price || '') as string,
        status: (state?.detail?.status || '') as string,
      }}
      validationSchema={FormikSchema}
      onSubmit={async values => {
        const formData: FormData = new FormData();
        formData.append('current_credits', values.current_credits);
        formData.append('free_credits', values.free_credits);
        formData.append('price', values.price);
        formData.append('discount_price', values.discount_price);
        formData.append('status', values.status);

        if (props?.edit) {
          formData.append('id', state?.detail?.id || '');
        }
        if (request) {
          if (props?.edit) {
            const req = (await request('UPDATE_CREDITS', formData)) as REQUEST;
            if (req.status) {
              router.push('/credits');
            }
          } else {
            const req = (await request('ADD_CREDITS', formData)) as REQUEST;
            if (req.status) {
              router.push('/credits');
            }
          }
        }
      }}
    >
      {({ handleSubmit, handleChange, values, errors }) => (
        <Form noValidate onSubmit={handleSubmit} id="addForm" className="form-space">
          <div className={styles.formField}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Total Credits *</Form.Label>
                  <Form.Control
                    placeholder="Total Credits"
                    name="current_credits"
                    type="number"
                    onChange={handleChange}
                    value={values.current_credits}
                    isInvalid={!!errors.current_credits}
                  />
                  {errors.current_credits ? (
                    <Form.Control.Feedback type="invalid">{errors.current_credits}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Free Credits *</Form.Label>
                  <Form.Control
                    placeholder="Free Credits"
                    name="free_credits"
                    type="number"
                    onChange={handleChange}
                    value={values.free_credits}
                    isInvalid={!!errors.free_credits}
                  />
                  {errors.free_credits ? (
                    <Form.Control.Feedback type="invalid">{errors.free_credits}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Price *</Form.Label>
                  <Form.Control
                    placeholder="Price"
                    name="price"
                    type="number"
                    onChange={handleChange}
                    value={values.price}
                    isInvalid={!!errors.price}
                  />
                  {errors.price ? <Form.Control.Feedback type="invalid">{errors.price}</Form.Control.Feedback> : null}
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Discount Price *</Form.Label>
                  <Form.Control
                    placeholder="Discount Price"
                    name="discount_price"
                    type="number"
                    onChange={handleChange}
                    value={values.discount_price}
                    isInvalid={!!errors.discount_price}
                  />
                  {errors.discount_price ? (
                    <Form.Control.Feedback type="invalid">{errors.discount_price}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Check // prettier-ignore
                    type="switch"
                    id="custom-switch"
                    label="Status"
                    onChange={handleChange}
                    name="status"
                    defaultChecked={values.status == '1' ? true : false}
                    isInvalid={!!errors.status}
                  />
                  {errors.status ? <Form.Control.Feedback type="invalid">{errors.status}</Form.Control.Feedback> : null}
                </Form.Group>
              </Col>
            </Row>
          </div>
          <Row>
            <Col md={1}>
              <Button
                disabled={Boolean(Object.keys(errors).length)}
                size="sm"
                type="submit"
                className="loginBtn customBtn"
              >
                {loading?.ADD_CREDITS_LOADING ? ButtonLoader() : props.edit ? 'Update' : 'Save'}
              </Button>
            </Col>
          </Row>
        </Form>
      )}
    </Formik>
  );
}

export default FormPage;
