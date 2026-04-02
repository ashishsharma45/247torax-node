import 'jodit/build/jodit.min.css';

import { Formik } from 'formik';
import JoditReact from 'jodit-react-ts';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { Button, Col, Form, Row } from 'react-bootstrap';
import * as Yup from 'yup';

import { useLoading, useRequest } from '@/components/App';
import styles from '@/styles/Components/Address/Address.module.scss';
import { CITY_PROPS, REQUEST } from '@/types/interfaces';
const FormikSchema = Yup.object().shape({
  name: Yup.string().trim().min(2, 'Too Short!').required('Required'),
  descriptions: Yup.string().trim().min(2, 'Too Short!'),
});

function CityForm(props: CITY_PROPS) {
  const router = useRouter();
  const { request, loading } = useRequest();
  const { ButtonLoader } = useLoading();
  const { state } = props;

  const [descriptions, setdescriptions] = useState<string>('');
  const [second_description, setsecond_description] = useState<string>('');

  return (
    <Formik
      enableReinitialize={true}
      initialValues={{
        name: (state?.CityDetail?.name || '') as string,
        h1Tag: (state?.CityDetail?.h1Tag || '') as string,
        small_description: (state?.CityDetail?.small_description || '') as string,
        escort_description: (state?.CityDetail?.escort_description || '') as string,
        male_escort_description: (state?.CityDetail?.male_escort_description || '') as string,
        massage_description: (state?.CityDetail?.massage_description || '') as string,

        descriptions: (state?.CityDetail?.descriptions || '') as string,
        second_description: (state?.CityDetail?.second_description || '') as string,
        titleTag: (state?.CityDetail?.titleTag || '') as string,
        descriptionTag: (state?.CityDetail?.descriptionTag || '') as string,
        keywordTag: (state?.CityDetail?.keywordTag || '') as string,
      }}
      validationSchema={FormikSchema}
      onSubmit={async values => {
        const formData: FormData = new FormData();
        formData.append('description', descriptions);
        formData.append('second_description', second_description);
        formData.append('h1Tag', values.h1Tag);
        formData.append('small_description', values.small_description);
        formData.append('escort_description', values.escort_description);
        formData.append('male_escort_description', values.male_escort_description);
        formData.append('massage_description', values.massage_description);
        formData.append('titleTag', values.titleTag);
        formData.append('descriptionTag', values.descriptionTag);
        formData.append('keywordTag', values.keywordTag);

        formData.append('name', values.name);
        if (props?.edit) {
          formData.append('id', state?.CityDetail?.id);
        }
        if (request) {
          if (props?.edit) {
            const req = (await request('updateCity', formData)) as REQUEST;
            if (req.status) {
              router.push('/city');
            }
          } else {
            const req = (await request('addCity', formData)) as REQUEST;
            if (req.status) {
              router.push('/city');
            }
          }
        }
      }}
    >
      {({ handleSubmit, handleChange, values, errors }) => (
        <Form noValidate onSubmit={handleSubmit} id="addForm" className="form-space">
          <div className={styles.formField}>
            <Row>
              <Col md={9}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Name *</Form.Label>
                  <Form.Control
                    placeholder="Name"
                    name="name"
                    type="text"
                    onChange={handleChange}
                    value={values.name}
                    isInvalid={!!errors.name}
                  />
                  {errors.name ? <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback> : null}
                </Form.Group>
              </Col>
              <Col md={9}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>H1 Tag *</Form.Label>
                  <Form.Control
                    placeholder="H1 Tag"
                    name="h1Tag"
                    type="text"
                    onChange={handleChange}
                    value={values.h1Tag}
                    isInvalid={!!errors.h1Tag}
                  />
                  {errors.h1Tag ? <Form.Control.Feedback type="invalid">{errors.h1Tag}</Form.Control.Feedback> : null}
                </Form.Group>
              </Col>
              <Col md={9}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Small Description *</Form.Label>
                  <Form.Control
                    placeholder="Small Description"
                    name="small_description"
                    type="text"
                    onChange={handleChange}
                    value={values.small_description}
                    isInvalid={!!errors.small_description}
                  />
                  {errors.small_description ? (
                    <Form.Control.Feedback type="invalid">{errors.small_description}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col md={9}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Meta Title Tag *</Form.Label>
                  <Form.Control
                    placeholder="Meta Title Tag"
                    name="titleTag"
                    type="text"
                    onChange={handleChange}
                    value={values.titleTag}
                    isInvalid={!!errors.titleTag}
                  />
                  {errors.titleTag ? (
                    <Form.Control.Feedback type="invalid">{errors.titleTag}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col md={9}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Meta Description Tag *</Form.Label>
                  <Form.Control
                    placeholder="Meta Description Tag"
                    name="descriptionTag"
                    type="text"
                    onChange={handleChange}
                    value={values.descriptionTag}
                    isInvalid={!!errors.descriptionTag}
                  />
                  {errors.descriptionTag ? (
                    <Form.Control.Feedback type="invalid">{errors.descriptionTag}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col md={9}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Meta Keyword Tag *</Form.Label>
                  <Form.Control
                    placeholder="Meta Keyword Tag"
                    name="keywordTag"
                    type="text"
                    onChange={handleChange}
                    value={values.keywordTag}
                    isInvalid={!!errors.keywordTag}
                  />
                  {errors.keywordTag ? (
                    <Form.Control.Feedback type="invalid">{errors.keywordTag}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Description *</Form.Label>
                  <JoditReact
                    config={{
                      readonly: false,
                      toolbar: true,
                      showXPathInStatusbar: false,
                      askBeforePasteHTML: false,
                      askBeforePasteFromWord: false,
                      askBeforePasteText: false,
                      uploader: {
                        insertImageAsBase64URI: true, // Use base64 for image upload (drag/drop, paste, upload dialog)
                        imagesExtensions: ['jpg', 'png', 'jpeg', 'gif', 'bmp', 'webp'],
                        url: '', // No AJAX upload, only base64
                      },
                      filebrowser: {
                        ajax: {
                          url: '', // No server file browser
                        },
                        upload: {
                          url: '', // No upload URL, use local only
                        },
                      },
                    }}
                    defaultValue={values.descriptions}
                    onChange={content => {
                      setdescriptions(content);
                    }}
                  />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Second Description *</Form.Label>
                  <JoditReact
                    config={{
                      readonly: false,
                      toolbar: true,
                      showXPathInStatusbar: false,
                      askBeforePasteHTML: false,
                      askBeforePasteFromWord: false,
                      askBeforePasteText: false,
                    }}
                    defaultValue={values.second_description}
                    onChange={content => {
                      setsecond_description(content);
                    }}
                  />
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
                {loading?.addUser_LOADING ? ButtonLoader() : props.edit ? 'Update' : 'Save'}
              </Button>
            </Col>
          </Row>
        </Form>
      )}
    </Formik>
  );
}

export default CityForm;
