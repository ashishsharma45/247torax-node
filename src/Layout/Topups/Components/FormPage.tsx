import { Formik } from 'formik';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { Button, Col, Form, Row } from 'react-bootstrap';
import * as Yup from 'yup';

import { useLoading, useRequest } from '@/components/App';
import styles from '@/styles/Components/Address/Address.module.scss';
import { REQUEST, TOPUPS_PROPS } from '@/types/interfaces';
import { commonStringValidator, toastr } from '@/utils/helpers';

const FormikSchema = Yup.object().shape({
  title: Yup.string().required('Title is required'),
  discount_price: commonStringValidator,
  price: commonStringValidator,
  image: Yup.string(),
});

function FormPage(props: TOPUPS_PROPS) {
  const router = useRouter();
  const { request, loading } = useRequest();
  const { ButtonLoader } = useLoading();
  const { state } = props;
  const [fileData, setfileData] = useState<{
    file: File | null;
    preView: string;
  }>({
    file: null,
    preView: state?.detail?.image ?? '/assets/images/user-profile.png',
  });
  const onFileChange = async (event: any) => {
    const file = event.target.files[0];
    const fileTypes = ['image/png', 'image/jpg', 'image/jpeg', 'image/bmp'];
    if (!fileTypes.includes(file.type)) return toastr('InvalidImage', 'warning');
    setfileData({
      file: file,
      preView: URL.createObjectURL(file),
    });
  };

  return (
    <Formik
      enableReinitialize={true}
      initialValues={{
        title: (state?.detail?.title || '') as string,
        price: (state?.detail?.price || '') as string,
        discount_price: (state?.detail?.discount_price || '') as string,
        status: (state?.detail?.status || '') as string,
        is_full: (state?.detail?.is_full || '') as string,
        days: (state?.detail?.days || '') as string,
        tops: (state?.detail?.tops || '') as string,
      }}
      validationSchema={FormikSchema}
      onSubmit={async values => {
        const formData: FormData = new FormData();
        if (fileData.file) {
          formData.append('image', fileData.file);
        }
        formData.append('title', values.title);
        formData.append('price', values.price);
        formData.append('discount_price', values.discount_price);
        formData.append('is_full', values.is_full);
        formData.append('status', values.status);
        formData.append('days', values.days);
        formData.append('tops', values.tops);

        if (props?.edit) {
          formData.append('id', state?.detail?.id || '');
        }
        if (request) {
          if (props?.edit) {
            const req = (await request('UPDATE_TOPUPS', formData)) as REQUEST;
            if (req.status) {
              router.push('/topups');
            }
          } else {
            const req = (await request('ADD_TOPUPS', formData)) as REQUEST;
            if (req.status) {
              router.push('/topups');
            }
          }
        }
      }}
    >
      {({ handleSubmit, handleChange, values, errors }) => (
        <Form noValidate onSubmit={handleSubmit} id="addForm" className="form-space">
          <div className={styles.formField}>
            <Row>
              <Col md={12}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Image *</Form.Label>
                  <div className="upload-wrp">
                    <span>
                      <img
                        onError={({ currentTarget }) => {
                          currentTarget.onerror = null; // prevents looping
                          currentTarget.src = '/assets/images/user-profile.png';
                        }}
                        src={fileData.preView}
                        alt="Banner Image"
                      />
                    </span>
                    <div>
                      <input
                        accept="image/png, image/gif, image/jpeg, image/jpg, image/bmp"
                        className={'form-control'}
                        id="chooseProfilePicture"
                        type="file"
                        onChange={onFileChange}
                        style={{ display: 'none' }}
                      />
                      <label
                        className={`${styles.greenBtn} customBtn`}
                        style={{
                          cursor: 'pointer',
                        }}
                        htmlFor="chooseProfilePicture"
                      >
                        Upload Image
                      </label>
                    </div>
                  </div>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Title *</Form.Label>
                  <Form.Control
                    placeholder="Title"
                    name="title"
                    type="text"
                    onChange={handleChange}
                    value={values.title}
                    isInvalid={!!errors.title}
                  />
                  {errors.title ? <Form.Control.Feedback type="invalid">{errors.title}</Form.Control.Feedback> : null}
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Days *</Form.Label>
                  <Form.Control
                    placeholder="How Much Top Ads In Day"
                    name="days"
                    type="number"
                    onChange={handleChange}
                    value={values.days}
                    isInvalid={!!errors.days}
                  />
                  {errors.days ? <Form.Control.Feedback type="invalid">{errors.days}</Form.Control.Feedback> : null}
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>How Much Ads In Top *</Form.Label>
                  <Form.Control
                    placeholder="How Much Ads In Top"
                    name="tops"
                    type="number"
                    onChange={handleChange}
                    value={values.tops}
                    isInvalid={!!errors.tops}
                  />
                  {errors.tops ? <Form.Control.Feedback type="invalid">{errors.tops}</Form.Control.Feedback> : null}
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
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Check // prettier-ignore
                    type="switch"
                    id="custom-switch"
                    label="Full Day"
                    onChange={handleChange}
                    name="is_full"
                    defaultChecked={values.is_full == '1' ? true : false}
                    isInvalid={!!errors.is_full}
                  />
                  {errors.is_full ? (
                    <Form.Control.Feedback type="invalid">{errors.is_full}</Form.Control.Feedback>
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
                {loading?.ADD_TOPUPS_LOADING ? ButtonLoader() : props.edit ? 'Update' : 'Save'}
              </Button>
            </Col>
          </Row>
        </Form>
      )}
    </Formik>
  );
}

export default FormPage;
