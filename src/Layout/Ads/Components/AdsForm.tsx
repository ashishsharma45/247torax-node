import 'jodit/build/jodit.min.css';

import { Formik } from 'formik';
import JoditReact from 'jodit-react-ts';
import moment from 'moment';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Button, Col, Form, Row } from 'react-bootstrap';
import * as Yup from 'yup';

import { useLoading, useRequest } from '@/components/App';
import CustomAutomplete from '@/components/Default/Autocomplete';
import settings from '@/settings.js';
import styles from '@/styles/Components/Address/Address.module.scss';
import { ADS_DATA, ADS_PROPS, REQUEST } from '@/types/interfaces';
import { confirmDialog, phoneRegExp } from '@/utils/helpers';

const AddFormikSchema = Yup.object().shape({
  title: Yup.string().trim().min(6, 'Too Short!').max(255, 'Too Long!').required('Required'),
  // .test(
  //   'Unique Title',
  //   'Title already in use', // <- key, message
  //   async function (value) {
  //     if (value && value.length % 1 === 0) {
  //       const res: ReturnType<any> = await api(`${process.env.BACKEND_API_URL}ads/check-unique`, 'POST', {
  //         data: { title: value },
  //       });
  //       if (res.status) {
  //         const resData: any = res.data;
  //         return resData;
  //       } else {
  //         return false;
  //       }
  //     } else {
  //       return true;
  //     }
  //   },
  // ),
  city: Yup.string().required('Required'),
  category: Yup.string().required('Required'),
  postal_code: Yup.string().matches(phoneRegExp, 'Invalid Zip Code').min(6, 'Too Short!').max(6, 'Too Long!'),
  contact_no: Yup.string()
    .trim()
    .matches(phoneRegExp, 'Invalid Phone')
    .min(10, 'Too Short!')
    .max(10, 'Too Long!')
    .required('Required'),
  age: Yup.number().min(1).max(90).required('Required'),
  email_address: Yup.string().email('Invalid email').required('Required'),
  startDateTIme: Yup.string().required('Required'),
  endDateTIme: Yup.string().required('Required'),
});
const EditFormikSchema = Yup.object().shape({
  title: Yup.string().trim().min(6, 'Too Short!').max(255, 'Too Long!').required('Required'),
  city: Yup.string().required('Required'),
  category: Yup.string().required('Required'),
  contact_no: Yup.string()
    .trim()
    .matches(phoneRegExp, 'Invalid Phone')
    .min(9, 'Too Short!')
    .max(11, 'Too Long!')
    .required('Required'),
  age: Yup.number().min(1).max(90).required('Required'),
  email_address: Yup.string().email('Invalid email').required('Required'),
});
const formatLoadDate = (date: string | Date) => {
  if (date) {
    return moment(date).format('YYYY-MM-DD HH:mm');
  }
};
function AdsForm(props: ADS_PROPS) {
  const router = useRouter();
  const { request, loading } = useRequest();
  const { ButtonLoader } = useLoading();
  const { state } = props;
  const [description, setDescription] = useState<string>('');
  const [fileData, setFileData] = useState<{ id: any; fileData: any; preView: any; rotation: number }[]>([]);

  const getAdsDetail = useCallback(async () => {
    if (state?.adsDetail?.ads_images) {
      const ImagesArray = state?.adsDetail?.ads_images.map((e: any) => {
        return { id: e.id, fileData: null, preView: process.env.REACT_APP_API_UPLOADS + e.image_url, rotation: 0 };
      });

      setFileData([...fileData, ...ImagesArray]);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state?.adsDetail?.ads_images]);

  useEffect(() => {
    getAdsDetail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFileChange = (event: any) => {
    const ImagesArray = Object.entries(event.target.files).map((e: any) => {
      return { id: null, fileData: e[1], preView: URL.createObjectURL(e[1]), rotation: 0 };
    });
    setFileData([...fileData, ...ImagesArray]);
  };

  function handleImageDrop(event: any) {
    event.preventDefault();
    const droppedFile = event.dataTransfer.files;
    const ImagesArray = Object.entries(droppedFile).map((e: any) => {
      return { id: null, fileData: e[1], preView: URL.createObjectURL(e[1]), rotation: 0 };
    });
    setFileData([...fileData, ...ImagesArray]);
  }

  function handleDragOver(event: React.DragEvent<HTMLLabelElement>) {
    event.preventDefault();
  }
  async function deleteImage(key: number, type: boolean) {
    if (type == true) {
      const confirm = await confirmDialog('Are you sure to remove ad image?');
      if (confirm) (await request('removeAdsImage', { id: key })) as REQUEST;
      const s = fileData.filter(item => item.id !== key);
      setFileData(s);
    } else {
      const s = fileData.filter((item, index) => index !== key);
      setFileData(s);
    }
  }
  function rotate(key: number) {
    const updatedFiles = [...fileData]; // Create a copy of the files array
    let newRotation = updatedFiles[key].rotation + 90;
    if (newRotation >= 360) {
      newRotation -= 360; // Fix: Should be "-=" to subtract 360
    }
    updatedFiles[key].rotation = newRotation;

    setFileData(updatedFiles);
  }
  const filePreview = useMemo(() => {
    return (
      <>
        {fileData?.map((file: { id: any; fileData: any; preView: any; rotation: number }, key: number) => (
          <div key={key} className="img-upload-grid">
            <div className="up-img-inner-box img-inserted">
              <label className="card w-100 mb-0">
                <div className="img-preview-label no-drag"></div>
                <div className="image-overlay-item-wrap">
                  <span
                    className="delete-img"
                    onClick={() => deleteImage(file.id == null ? key : file.id, file.id == null ? false : true)}
                  >
                    <i className="fa fa-times" aria-hidden="true"></i>
                  </span>
                  <span className="rotate-img" onClick={() => rotate(key)}>
                    <i className="fa fa-undo" aria-hidden="true"></i>
                  </span>
                </div>
                <img
                  src={file.preView}
                  style={{ transform: `rotate(${file.rotation}deg)` }}
                  className="uploaded-img pic-view_3412175"
                  id="pic-view"
                  alt="Image Preview"
                />
              </label>
            </div>
          </div>
        ))}
      </>
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fileData]);

  return (
    <Formik
      enableReinitialize={true}
      initialValues={
        {
          title: (state?.adsDetail?.title || '') as string,
          category: (state?.adsDetail?.category || '') as string,
          city: (state?.adsDetail?.city || '') as string,
          postal_code: (state?.adsDetail?.postal_code || '') as string,
          area: (state?.adsDetail?.area || '') as string,
          address: (state?.adsDetail?.address || '') as string,
          price: (state?.adsDetail?.price || '') as string,
          contact_no: (state?.adsDetail?.contact_no || '') as string,
          age: (state?.adsDetail?.age || '') as string,
          email_address: (state?.adsDetail?.email_address || '') as string,
          endDateTIme: '',
          startDateTIme: '',
          is_call: (state?.adsDetail?.is_call || false) as boolean,
          is_whatsapp: (state?.adsDetail?.is_whatsapp || false) as boolean,
        } as ADS_DATA
      }
      validationSchema={props?.edit ? EditFormikSchema : AddFormikSchema}
      onSubmit={async values => {
        const formData: FormData = new FormData();

        for (const key in values) {
          formData.append(key, values[key]);
        }
        formData.append('description', description);
        for (const key in fileData) {
          formData.append('images', fileData[key].fileData);
        }
        if (props?.edit) {
          formData.append('id', state?.adsDetail?.id || '');
        }
        if (request) {
          if (props?.edit) {
            const req = (await request('updateAds', formData)) as REQUEST;
            if (req.status) {
              router.push('/ads');
            }
          } else {
            const req = (await request('addAds', formData)) as REQUEST;
            if (req.status) {
              router.push('/ads');
            }
          }
        }
      }}
    >
      {({ handleSubmit, handleChange, values, errors, setFieldValue }) => (
        <Form noValidate onSubmit={handleSubmit} id="addForm" className="form-space">
          <div className={styles.formField}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  {/* <Form.Label>City *</Form.Label> */}
                  {/* <Form.Select
                    onChange={handleChange}
                    name={`city`}
                    className="form-control browser-default custom-select-s"
                    value={values.city}
                    isInvalid={!!errors.city}
                  >
                    <option>Select city</option>
                    {cityOption}
                  </Form.Select> */}
                  <CustomAutomplete
                    label={'City'}
                    type="text"
                    loading={false}
                    clearOption={() => {
                      setFieldValue('city', '');
                    }}
                    name={'city'}
                    onSelect={(e, val) => {
                      const label = val.label as string;
                      setFieldValue('city', label.replace(' ', '-').toLowerCase());
                      return label;
                    }}
                    filter={true} //If not remote
                    value={
                      values.city
                        ? settings?.city.find(vl => vl.label.replace(' ', '-').toLowerCase() === values.city)?.label ||
                          ''
                        : ''
                    }
                    data={settings?.city}
                    filterfrom={val => val.label as string}
                    getvalue={val => val.label as string}
                    placeholder={''}
                  />
                  {errors.city ? <Form.Control.Feedback type="invalid">{errors.city}</Form.Control.Feedback> : null}
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Category *</Form.Label>
                  <Form.Select
                    onChange={handleChange}
                    name={`category`}
                    className="form-control browser-default custom-select-s"
                    value={values.category}
                    isInvalid={!!errors.category}
                  >
                    <option>Select Category</option>
                    <option value={'escorts'}>Escorts (Call Girls)</option>
                    <option value={'male-escorts'}>Male Escorts (Play Boy)</option>
                    <option value={'massage'}>Massage</option>
                  </Form.Select>
                  {errors.category ? (
                    <Form.Control.Feedback type="invalid">{errors.category}</Form.Control.Feedback>
                  ) : null}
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
                    }}
                    defaultValue={state?.adsDetail?.description}
                    onChange={content => {
                      setDescription(content);
                    }}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label htmlFor="postal_code">Zip Code</Form.Label>
                  <Form.Control
                    type="text"
                    name="postal_code"
                    onChange={handleChange}
                    value={values.postal_code}
                    isInvalid={!!errors.postal_code}
                  />
                  {errors.postal_code ? (
                    <Form.Control.Feedback type="invalid">{errors.postal_code}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <div className="labeld-row">
                    <Form.Label htmlFor="area">Area / District / Neighborhood</Form.Label>
                  </div>
                  <Form.Control
                    type="text"
                    name="area"
                    onChange={handleChange}
                    value={values.area}
                    isInvalid={!!errors.area}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label htmlFor="address">Address</Form.Label>
                  <Form.Control
                    type="text"
                    name="address"
                    onChange={handleChange}
                    value={values.address}
                    isInvalid={!!errors.address}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Telephone Contact *</Form.Label>
                  <Form.Control
                    type="text"
                    name="contact_no"
                    onChange={handleChange}
                    value={values.contact_no}
                    isInvalid={!!errors.contact_no}
                  />
                  {errors.contact_no ? (
                    <Form.Control.Feedback type="invalid">{errors.contact_no}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col md={2}>
                <Form.Group className="mb-3">
                  <Form.Label>Age *</Form.Label>
                  <Form.Control
                    type="text"
                    name="age"
                    onChange={handleChange}
                    value={values.age}
                    isInvalid={!!errors.age}
                  />
                  {errors.age ? <Form.Control.Feedback type="invalid">{errors.age}</Form.Control.Feedback> : null}
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Email *</Form.Label>
                  <Form.Control
                    type="email"
                    name="email_address"
                    onChange={handleChange}
                    value={values.email_address}
                    isInvalid={!!errors.email_address}
                  />
                  {errors.email_address ? (
                    <Form.Control.Feedback type="invalid">{errors.email_address}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col xs={6} sm={6} md={2}>
                <Form.Group className="mb-3">
                  <div className="custom-checkbox">
                    <Form.Check
                      type="checkbox"
                      name="is_call"
                      onChange={handleChange}
                      checked={values.is_call ? true : false}
                      id="custom-checkbox"
                      label="Call"
                    />
                    <img src="/assets/img/phone.png" alt="" />
                  </div>
                </Form.Group>
              </Col>
              <Col xs={6} sm={6} md={2}>
                <Form.Group className="mb-3">
                  <div className="custom-checkbox">
                    <Form.Check
                      type="checkbox"
                      name="is_whatsapp"
                      onChange={handleChange}
                      checked={values.is_whatsapp ? true : false}
                      id="custom-checkbox"
                      label="Whatsapp"
                    />
                    <img src="/assets/img/whatsapp.png" className="whatsapp-img" alt="" />
                  </div>
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <div className="photos-sec mb-3">
                <div className="photo-tit">
                  <h4>STARTING TODAY YOUR PICTURES</h4>
                  <h3>ARE 100% GUARANTEED BY 247Torax</h3>
                </div>
                <div className="images-row-items">
                  {filePreview}
                  <div className="up-img-row">
                    <label
                      onDrop={handleImageDrop}
                      onDragOver={handleDragOver}
                      className="file-upload-inner"
                      htmlFor="banner-upload-settings"
                    >
                      <div className="img-default-col removebox">
                        <div className="img-v-center">
                          <p>
                            YOU CAN UPLOAD UP TO <span className="imgcount">10</span> PICTURES
                          </p>
                          <input
                            accept=".jpg, .jpeg, .png, .gif"
                            onChange={handleFileChange}
                            type="file"
                            multiple
                            id="banner-upload-settings"
                            hidden
                          />
                          <p className="cam-icon">
                            <i className="fa fa-camera" aria-hidden="true"></i>
                          </p>
                          <p className="img-drag-drop">Drag the picture here or click to select them</p>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </Row>
            <Row>
              <Col xl={6} lg={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Select Start Date *</Form.Label>
                  <Form.Control
                    type="datetime-local"
                    placeholder="Select Date"
                    onChange={handleChange}
                    name={`startDateTIme`}
                    value={formatLoadDate(values.startDateTIme)}
                    isInvalid={!!errors?.startDateTIme}
                  />
                  {errors?.startDateTIme ? (
                    <Form.Control.Feedback type="invalid">{errors?.startDateTIme}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
              <Col xl={6} lg={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Select End Date *</Form.Label>
                  <Form.Control
                    type="datetime-local"
                    placeholder="Select Date"
                    onChange={handleChange}
                    name={`endDateTIme`}
                    value={formatLoadDate(values.endDateTIme)}
                    isInvalid={!!errors?.endDateTIme}
                  />
                  {errors?.endDateTIme ? (
                    <Form.Control.Feedback type="invalid">{errors?.endDateTIme}</Form.Control.Feedback>
                  ) : null}
                </Form.Group>
              </Col>
            </Row>
          </div>
          <Row>
            <Col md={1}>
              <Button
                // disabled={Boolean(Object.keys(errors).length)}
                size="sm"
                type="submit"
                className="loginBtn customBtn"
                onClick={() => console.log(errors)}
              >
                {loading?.addAds_LOADING ? ButtonLoader() : props.edit ? 'Update' : 'Save'}
              </Button>
            </Col>
          </Row>
        </Form>
      )}
    </Formik>
  );
}

export default AdsForm;
