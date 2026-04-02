import 'jodit/build/jodit.min.css';

import { Formik } from 'formik';
import moment from 'moment';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { Button, Col, Form, Row } from 'react-bootstrap';
import * as Yup from 'yup';

import { useLoading, useRequest } from '@/components/App';
import MarkdownEditor from '@/components/Default/MarkdownEditor';
import styles from '@/styles/Components/Address/Address.module.scss';
import { BLOGSPAGE_PROPS, REQUEST } from '@/types/interfaces';
import { api } from '@/utils/axiosInterceptor';
import { toastr } from '@/utils/helpers';
const AddFormikSchema = Yup.object().shape({
  category: Yup.string().trim().min(2, 'Too Short!').required('Required'),
  title: Yup.string()
    .trim()
    .min(2, 'Too Short!')
    .required('Required')
    .test(
      'Unique Title',
      'Title already in use', // <- key, message
      async function (value) {
        if (value && value.length % 1 === 0) {
          const res: ReturnType<any> = await api(`${process.env.BACKEND_API_URL}blogs/check-unique`, 'POST', {
            data: { title: value },
          });
          if (res.status) {
            const resData: any = res.data;
            return resData;
          } else {
            return false;
          }
        } else {
          return true;
        }
      },
    ),
  short_description: Yup.string().trim().min(2, 'Too Short!'),
  long_description: Yup.string().trim().min(2, 'Too Short!'),
  event_date: Yup.string().required('Required'),
  author_name: Yup.string().trim().min(2, 'Too Short!').required('Required'),
});
const EditFormikSchema = Yup.object().shape({
  category: Yup.string().trim().min(2, 'Too Short!').required('Required'),
  title: Yup.string().trim().min(2, 'Too Short!').required('Required'),
  short_description: Yup.string().trim().min(2, 'Too Short!'),
  long_description: Yup.string().trim().min(2, 'Too Short!'),
  event_date: Yup.string().required('Required'),
  author_name: Yup.string().trim().min(2, 'Too Short!').required('Required'),
});
const formatLoadDate = (date: string | Date) => {
  if (date) {
    return moment(date).format('YYYY-MM-DD HH:mm');
  }
};
function BlogsForm(props: BLOGSPAGE_PROPS) {
  const router = useRouter();
  const { request, loading } = useRequest();
  const { ButtonLoader } = useLoading();
  const { state } = props;
  const [fileData, setfileData] = useState<{
    file: File | null;
    preView: string;
  }>({
    file: null,
    preView: state?.blogsDetail?.image ?? '/assets/images/user-profile.png',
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
        category: (state?.blogsDetail?.category || '') as string,
        title: (state?.blogsDetail?.title || '') as string,
        short_description: (state?.blogsDetail?.short_description || '') as string,
        long_description: (state?.blogsDetail?.long_description || '') as string,
        event_date: (state?.blogsDetail?.event_date || '') as string,
        author_name: (state?.blogsDetail?.author_name || '') as string,
        meta_title: (state?.blogsDetail?.meta_title || '') as string,
        meta_keyword: (state?.blogsDetail?.meta_keyword || '') as string,
        meta_description: (state?.blogsDetail?.meta_description || '') as string,
        meta_social_description: (state?.blogsDetail?.meta_social_description || '') as string,
      }}
      validationSchema={props?.edit ? EditFormikSchema : AddFormikSchema}
      onSubmit={async values => {
        const formData: FormData = new FormData();
        if (fileData.file) {
          formData.append('image', fileData.file);
        }
        formData.append('category', values.category);
        formData.append('short_description', values.short_description);
        formData.append('meta_title', values.meta_title);
        formData.append('meta_keyword', values.meta_keyword);
        formData.append('meta_description', values.meta_description);
        formData.append('meta_social_description', values.meta_social_description);
        formData.append('long_description', values.long_description);
        formData.append('event_date', values.event_date);
        formData.append('author_name', values.author_name);
        formData.append('title', values.title);
        if (props?.edit) {
          formData.append('id', state?.blogsDetail?.id);
        }
        if (request) {
          if (props?.edit) {
            const req = (await request('updateBlogs', formData)) as REQUEST;
            if (req.status) {
              router.push('/blogs');
            }
          } else {
            const req = (await request('addBlogs', formData)) as REQUEST;
            if (req.status) {
              router.push('/blogs');
            }
          }
        }
      }}
    >
      {({ handleSubmit, handleChange, values, setFieldValue, errors }) => (
        <Form noValidate onSubmit={handleSubmit} id="addForm" className="form-space">
          <div className={styles.formField}>
            <Row>
              <Col md={3}>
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
                        alt="company-profile"
                        width={100}
                        height={100}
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
              <Col md={9}>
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
              <Col xl={6} md={6} lg={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Category *</Form.Label>
                  <Form.Control
                    placeholder="Category"
                    name="category"
                    type="text"
                    onChange={handleChange}
                    value={values.category}
                    isInvalid={!!errors.category}
                  />
                  {errors.category ? (
                    <Form.Control.Feedback type="invalid">{errors.category}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col xl={6} md={6} lg={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Author Name *</Form.Label>
                  <Form.Control
                    placeholder="Author Name"
                    name="author_name"
                    type="text"
                    onChange={handleChange}
                    value={values.author_name}
                    isInvalid={!!errors.author_name}
                  />
                  {errors.author_name ? (
                    <Form.Control.Feedback type="invalid">{errors.author_name}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col xl={6} md={6} lg={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Select Date *</Form.Label>
                  <Form.Control
                    type="datetime-local"
                    placeholder="Select Date"
                    onChange={handleChange}
                    name={`event_date`}
                    value={formatLoadDate(values.event_date)}
                    isInvalid={!!errors?.event_date}
                  />
                  {errors?.event_date ? (
                    <Form.Control.Feedback type="invalid">{errors?.event_date}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col xl={6} md={6} lg={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Meta Title</Form.Label>
                  <Form.Control
                    placeholder="meta title"
                    name="meta_title"
                    type="text"
                    onChange={handleChange}
                    value={values.meta_title}
                    isInvalid={!!errors.meta_title}
                  />
                  {errors.meta_title ? (
                    <Form.Control.Feedback type="invalid">{errors.meta_title}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Meta Keyword</Form.Label>
                  <Form.Control
                    placeholder="Meta Keyword"
                    name="meta_keyword"
                    type="text"
                    onChange={handleChange}
                    value={values.meta_keyword}
                    isInvalid={!!errors.meta_keyword}
                  />
                  {errors.meta_keyword ? (
                    <Form.Control.Feedback type="invalid">{errors.meta_keyword}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Meta Description</Form.Label>
                  <Form.Control
                    placeholder="meta description"
                    name="meta_description"
                    type="text"
                    onChange={handleChange}
                    value={values.meta_description}
                    isInvalid={!!errors.meta_description}
                  />
                  {errors.meta_description ? (
                    <Form.Control.Feedback type="invalid">{errors.meta_description}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Meta Social Description</Form.Label>
                  <Form.Control
                    placeholder="Meta Social Description"
                    name="meta_social_description"
                    type="text"
                    onChange={handleChange}
                    value={values.meta_social_description}
                    isInvalid={!!errors.meta_social_description}
                  />
                  {errors.meta_social_description ? (
                    <Form.Control.Feedback type="invalid">{errors.meta_social_description}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Short Description *</Form.Label>
                  <MarkdownEditor
                    config={{
                      readonly: false,
                      toolbar: true,
                      placeholder: 'Start typing...',
                      showCharsCounter: false,
                      showWordsCounter: false,
                      showXPathInStatusbar: false,
                      toolbarButtonSize: 'small',
                    }}
                    content={values.short_description}
                    onChange={content => setFieldValue('short_description', content)}
                  />
                  {/* <JoditReact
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
                      setShortDescription(content);
                    }}
                  /> */}
                </Form.Group>
              </Col>
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Long Description *</Form.Label>
                  <MarkdownEditor
                    config={{
                      readonly: false,
                      toolbar: true,
                      placeholder: 'Start typing...',
                      showCharsCounter: false,
                      showWordsCounter: false,
                      showXPathInStatusbar: false,
                      toolbarButtonSize: 'small',
                    }}
                    content={values.long_description}
                    onChange={content => setFieldValue('long_description', content)}
                  />
                  {/* <JoditReact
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
                      setlongDescription(content);
                    }}
                  /> */}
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

export default BlogsForm;
