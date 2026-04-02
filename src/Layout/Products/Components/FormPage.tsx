import 'jodit/build/jodit.min.css';

import { Formik } from 'formik';
import JoditReact from 'jodit-react-ts';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { Button, Col, Form, Row } from 'react-bootstrap';
import * as Yup from 'yup';

import { useLoading, useRequest } from '@/components/App';
import styles from '@/styles/Components/Address/Address.module.scss';
import { PRODUCTS_PROPS, REQUEST } from '@/types/interfaces';
import { toastr } from '@/utils/helpers';

const FormikSchema = Yup.object().shape({
  title: Yup.string().trim().min(2, 'Too Short!').required('Title is required'),
  long_description: Yup.string().trim().min(2, 'Too Short!'),
  short_description: Yup.string().trim().min(2, 'Too Short!'),
  image: Yup.string(),
});

function FormPage(props: PRODUCTS_PROPS) {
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
        sub_title: (state?.detail?.sub_title || '') as string,
        long_description: (state?.detail?.long_description || '') as string,
        short_description: (state?.detail?.short_description || '') as string,
        status: (state?.detail?.status || '') as string,
      }}
      validationSchema={FormikSchema}
      onSubmit={async values => {
        const formData: FormData = new FormData();
        if (fileData.file) {
          formData.append('image', fileData.file);
        }
        formData.append('title', values.title);
        formData.append('sub_title', values.sub_title);
        formData.append('long_description', values.long_description);
        formData.append('short_description', values.short_description);
        formData.append('status', values.status);

        if (props?.edit) {
          formData.append('id', state?.detail?.id || '');
        }
        if (request) {
          if (props?.edit) {
            const req = (await request('UPDATE_PRODUCTS', formData)) as REQUEST;
            if (req.status) {
              router.push('/products');
            }
          } else {
            const req = (await request('ADD_PRODUCTS', formData)) as REQUEST;
            if (req.status) {
              router.push('/products');
            }
          }
        }
      }}
    >
      {({ handleSubmit, handleChange, values, errors, setFieldValue }) => (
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
                  <Form.Label>Sub Title *</Form.Label>
                  <Form.Control
                    placeholder="Sub Title"
                    name="sub_title"
                    type="text"
                    onChange={handleChange}
                    value={values.sub_title}
                    isInvalid={!!errors.sub_title}
                  />
                  {errors.sub_title ? (
                    <Form.Control.Feedback type="invalid">{errors.sub_title}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Short Description *</Form.Label>
                  <JoditReact
                    config={{
                      readonly: false,
                      toolbar: true,
                      showXPathInStatusbar: false,
                      askBeforePasteHTML: false,
                      askBeforePasteFromWord: false,
                      askBeforePasteText: false,
                    }}
                    defaultValue={values.short_description}
                    onChange={content => {
                      setFieldValue('short_description', content);
                    }}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Long Description *</Form.Label>
                  <JoditReact
                    config={{
                      readonly: false,
                      toolbar: true,
                      showXPathInStatusbar: false,
                      askBeforePasteHTML: false,
                      askBeforePasteFromWord: false,
                      askBeforePasteText: false,
                    }}
                    defaultValue={values.long_description}
                    onChange={content => {
                      setFieldValue('long_description', content);
                    }}
                  />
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
                {loading?.ADD_PRODUCTS_LOADING ? ButtonLoader() : props.edit ? 'Update' : 'Save'}
              </Button>
            </Col>
          </Row>
        </Form>
      )}
    </Formik>
  );
}

export default FormPage;
