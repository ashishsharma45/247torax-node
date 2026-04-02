import { Formik } from 'formik';
import moment from 'moment';
import Link from 'next/link';
import React, { memo, useMemo } from 'react';
import { Button, Col, Form, Row, Tab, Tabs } from 'react-bootstrap';
import * as Yup from 'yup';

import { useLoading, useRequest } from '@/components/App';
import Modal from '@/components/Default/Modal';
import DefaultTable from '@/components/Default/Table';
import { useContainerContext } from '@/Layout/Container/context';
import { ADS_DATA, REQUEST } from '@/types/interfaces';
import { capitalizeFLetter, confirmDialog } from '@/utils/helpers';

const EditFormikSchema = Yup.object().shape({
  startDateTIme: Yup.string().required('Required'),
  endDateTIme: Yup.string().required('Required'),
});
const formatLoadDate = (date: string | Date) => {
  if (date) {
    return moment(date).format('YYYY-MM-DD HH:mm');
  }
};
const columns = [
  {
    dataField: '_id',
    text: 'ID',
    hidden: true,
  },
  {
    dataField: 'adsNo',
    text: 'Ad No',
  },
  {
    dataField: 'city',
    text: 'City',
  },
  {
    dataField: 'state',
    text: 'State',
  },
  {
    dataField: 'email_address',
    text: 'Email Address',
  },
  {
    dataField: 'contact_no',
    text: 'Contact No',
  },
  {
    dataField: 'payment_status',
    text: 'Payment Status',
    sort: false,
    search: false,
  },
  {
    dataField: 'status',
    text: 'Status',
  },
  {
    dataField: 'action',
    text: 'Action',
    search: false,
  },
];

function Index() {
  const { request, loading } = useRequest();
  const { ButtonLoader } = useLoading();
  const { state: globalState, dispatch: globalDispatch } = useContainerContext();
  const removeAds = async (id: string) => {
    const confirm = await confirmDialog('Are you sure to remove ads');
    if (confirm) (await request('removeAds', { id: id })) as REQUEST;
  };

  const changeStatusAds = async (id: string, status: string) => {
    const confirm = await confirmDialog(`Are you sure to ${status} this ads`);
    if (confirm) (await request('changeStatusAds', { id: id, status: status })) as REQUEST;
  };
  const getPublishAds = useMemo(
    () =>
      globalState?.getPublishAds && globalState?.getPublishAds?.result
        ? globalState?.getPublishAds?.result?.map((ad: ADS_DATA) => ({
            ...ad,
            payment_status: <>{ad.transactions.length ? 'Paid' : ad.type == 'free' ? 'Free' : 'Unpaid'}</>,
            city: <>{ad.city ? capitalizeFLetter(ad.city.replace('-', ' ')) : 'N/A'}</>,
            state: <>{ad.state ? capitalizeFLetter(ad.state.replace('-', ' ')) : 'N/A'}</>,
            status: (
              <>
                {(ad.transactions.length || ad.type == 'free') && ad.status == 'pending' ? (
                  <div className="d-flex justify-content-start">
                    <Button
                      title="Approve Ad"
                      variant="link"
                      onClick={() => changeStatusAds(ad.id, 'publish')}
                      className="btn_table "
                    >
                      <i className="fa fa-check"></i>
                    </Button>
                    <Button
                      title="Reject Ad"
                      variant="link"
                      onClick={() => changeStatusAds(ad.id, 'rejected')}
                      className="btn_table"
                    >
                      <i className="fa fa-close"></i>
                    </Button>
                  </div>
                ) : (
                  <span>{ad.status.charAt(0).toUpperCase() + ad.status.slice(1)}</span>
                )}
              </>
            ),
            action: (
              <>
                <div className="d-flex justify-content-end">
                  <span className="pr-1">
                    <Link href={`/ads/edit/${ad.id}`} className="btn_table">
                      <i className="fa fa-pencil text-success"></i>
                    </Link>
                  </span>
                  <Button variant="link" onClick={() => removeAds(ad.id)} className="btn_table">
                    <i className="fa fa-trash text-danger"></i>
                  </Button>
                  <Button className="btn_table" variant="link" onClick={() => viewDetails(ad)}>
                    <i role="button" className="fa fa-eye text-primary"></i>
                  </Button>
                  <Button className="btn_table" variant="link" title="Renew Ads" onClick={() => renewAds(ad)}>
                    <i className="fa fa-repeat text-success" aria-hidden="true"></i>
                  </Button>
                </div>
              </>
            ),
          }))
        : [],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [globalState?.getPublishAds],
  );

  const getPendingAds = useMemo(
    () =>
      globalState?.getPendingAds && globalState?.getPendingAds?.result
        ? globalState?.getPendingAds?.result?.map((ad: ADS_DATA) => ({
            ...ad,
            payment_status: <>{ad.transactions.length ? 'Paid' : ad.type == 'free' ? 'Free' : 'Unpaid'}</>,
            city: <>{ad.city ? capitalizeFLetter(ad.city.replace('-', ' ')) : 'N/A'}</>,
            state: <>{ad.state ? capitalizeFLetter(ad.state.replace('-', ' ')) : 'N/A'}</>,
            status: (
              <>
                {(ad.transactions.length || ad.type == 'free') && ad.status == 'pending' ? (
                  <div className="d-flex justify-content-start">
                    <Button
                      title="Approve Ad"
                      variant="link"
                      onClick={() => changeStatusAds(ad.id, 'publish')}
                      className="btn_table "
                    >
                      <i className="fa fa-check"></i>
                    </Button>
                    <Button
                      title="Reject Ad"
                      variant="link"
                      onClick={() => changeStatusAds(ad.id, 'rejected')}
                      className="btn_table"
                    >
                      <i className="fa fa-close"></i>
                    </Button>
                  </div>
                ) : (
                  <span>{ad.status.charAt(0).toUpperCase() + ad.status.slice(1)}</span>
                )}
              </>
            ),
            action: (
              <>
                <div className="d-flex justify-content-end">
                  <span className="pr-1">
                    <Link href={`/ads/edit/${ad.id}`} className="btn_table">
                      <i className="fa fa-pencil text-success"></i>
                    </Link>
                  </span>
                  <Button variant="link" onClick={() => removeAds(ad.id)} className="btn_table">
                    <i className="fa fa-trash text-danger"></i>
                  </Button>
                  <Button className="btn_table" variant="link" onClick={() => viewDetails(ad)}>
                    <i role="button" className="fa fa-eye text-primary"></i>
                  </Button>
                </div>
              </>
            ),
          }))
        : [],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [globalState?.getPendingAds],
  );
  const getExpiredAds = useMemo(
    () =>
      globalState?.getExpiredAds && globalState?.getExpiredAds?.result
        ? globalState?.getExpiredAds?.result?.map((ad: ADS_DATA) => ({
            ...ad,
            payment_status: <>{ad.transactions.length ? 'Paid' : ad.type == 'free' ? 'Free' : 'Unpaid'}</>,
            city: <>{ad.city ? capitalizeFLetter(ad.city.replace('-', ' ')) : 'N/A'}</>,
            state: <>{ad.state ? capitalizeFLetter(ad.state.replace('-', ' ')) : 'N/A'}</>,
            status: (
              <>
                {(ad.transactions.length || ad.type == 'free') && ad.status == 'pending' ? (
                  <div className="d-flex justify-content-start">
                    <Button
                      title="Approve Ad"
                      variant="link"
                      onClick={() => changeStatusAds(ad.id, 'publish')}
                      className="btn_table "
                    >
                      <i className="fa fa-check"></i>
                    </Button>
                    <Button
                      title="Reject Ad"
                      variant="link"
                      onClick={() => changeStatusAds(ad.id, 'rejected')}
                      className="btn_table"
                    >
                      <i className="fa fa-close"></i>
                    </Button>
                  </div>
                ) : (
                  <span>{ad.status.charAt(0).toUpperCase() + ad.status.slice(1)}</span>
                )}
              </>
            ),
            action: (
              <>
                <div className="d-flex justify-content-end">
                  <span className="pr-1">
                    <Link href={`/ads/edit/${ad.id}`} className="btn_table">
                      <i className="fa fa-pencil text-success"></i>
                    </Link>
                  </span>
                  <Button variant="link" title="Delete Ads" onClick={() => removeAds(ad.id)} className="btn_table">
                    <i className="fa fa-trash text-danger"></i>
                  </Button>
                  <Button className="btn_table" variant="link" title="View Ads" onClick={() => viewDetails(ad)}>
                    <i role="button" className="fa fa-eye text-primary"></i>
                  </Button>
                  <Button className="btn_table" variant="link" title="Renew Ads" onClick={() => renewAds(ad)}>
                    <i className="fa fa-repeat text-success" aria-hidden="true"></i>
                  </Button>
                </div>
              </>
            ),
          }))
        : [],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [globalState?.getExpiredAds],
  );
  const getRejectedAds = useMemo(
    () =>
      globalState?.getRejectedAds && globalState?.getRejectedAds?.result
        ? globalState?.getRejectedAds?.result?.map((ad: ADS_DATA) => ({
            ...ad,
            payment_status: <>{ad.transactions.length ? 'Paid' : ad.type == 'free' ? 'Free' : 'Unpaid'}</>,
            city: <>{ad.city ? capitalizeFLetter(ad.city.replace('-', ' ')) : 'N/A'}</>,
            state: <>{ad.state ? capitalizeFLetter(ad.state.replace('-', ' ')) : 'N/A'}</>,
            status: (
              <>
                {(ad.transactions.length || ad.type == 'free') && ad.status == 'pending' ? (
                  <div className="d-flex justify-content-start">
                    <Button
                      title="Approve Ad"
                      variant="link"
                      onClick={() => changeStatusAds(ad.id, 'publish')}
                      className="btn_table "
                    >
                      <i className="fa fa-check"></i>
                    </Button>
                    <Button
                      title="Reject Ad"
                      variant="link"
                      onClick={() => changeStatusAds(ad.id, 'rejected')}
                      className="btn_table"
                    >
                      <i className="fa fa-close"></i>
                    </Button>
                  </div>
                ) : (
                  <span>{ad.status.charAt(0).toUpperCase() + ad.status.slice(1)}</span>
                )}
              </>
            ),
            action: (
              <>
                <div className="d-flex justify-content-end">
                  <span className="pr-1">
                    <Link href={`/ads/edit/${ad.id}`} className="btn_table">
                      <i className="fa fa-pencil text-success"></i>
                    </Link>
                  </span>
                  <Button variant="link" onClick={() => removeAds(ad.id)} className="btn_table">
                    <i className="fa fa-trash text-danger"></i>
                  </Button>
                  <Button className="btn_table" variant="link" onClick={() => viewDetails(ad)}>
                    <i role="button" className="fa fa-eye text-primary"></i>
                  </Button>
                </div>
              </>
            ),
          }))
        : [],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [globalState?.getRejectedAds],
  );
  const getDeletedAds = useMemo(
    () =>
      globalState?.getDeletedAds && globalState?.getDeletedAds?.result
        ? globalState?.getDeletedAds?.result?.map((ad: ADS_DATA) => ({
            ...ad,
            payment_status: <>{ad.transactions.length ? 'Paid' : ad.type == 'free' ? 'Free' : 'Unpaid'}</>,
            city: <>{ad.city ? capitalizeFLetter(ad.city.replace('-', ' ')) : 'N/A'}</>,
            state: <>{ad.state ? capitalizeFLetter(ad.state.replace('-', ' ')) : 'N/A'}</>,
            status: (
              <>
                {(ad.transactions.length || ad.type == 'free') && ad.status == 'pending' ? (
                  <div className="d-flex justify-content-start">
                    <Button
                      title="Approve Ad"
                      variant="link"
                      onClick={() => changeStatusAds(ad.id, 'publish')}
                      className="btn_table "
                    >
                      <i className="fa fa-check"></i>
                    </Button>
                    <Button
                      title="Reject Ad"
                      variant="link"
                      onClick={() => changeStatusAds(ad.id, 'rejected')}
                      className="btn_table"
                    >
                      <i className="fa fa-close"></i>
                    </Button>
                  </div>
                ) : (
                  <span>{ad.status.charAt(0).toUpperCase() + ad.status.slice(1)}</span>
                )}
              </>
            ),
            action: (
              <>
                <div className="d-flex justify-content-end">
                  <span className="pr-1">
                    <Link href={`/ads/edit/${ad.id}`} className="btn_table">
                      <i className="fa fa-pencil text-success"></i>
                    </Link>
                  </span>
                  <Button variant="link" onClick={() => removeAds(ad.id)} className="btn_table">
                    <i className="fa fa-trash text-danger"></i>
                  </Button>
                  <Button className="btn_table" variant="link" onClick={() => viewDetails(ad)}>
                    <i role="button" className="fa fa-eye text-primary"></i>
                  </Button>
                </div>
              </>
            ),
          }))
        : [],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [globalState?.getDeletedAds],
  );

  const viewDetails = (ad: ADS_DATA) => {
    globalDispatch({
      adsDetail: ad,
      showDetail: true,
    });
  };
  const renewAds = (ad: ADS_DATA) => {
    globalDispatch({
      adsDetail: ad,
      renew: true,
    });
  };
  const closeModal = (key: string) => {
    globalDispatch({ ...globalState, [key]: false });
  };
  const isLoading = useMemo(() => loading?.removeAds_LOADING || loading?.changeStatusAds_LOADING, [loading]);

  return (
    <div className="cmnTable">
      <div className="cmnTableHeader">
        <div className="tableHeading row">
          <div className="col-md-8 ">
            <h2>Ads List</h2>
          </div>
          <div className="col-md-4 ">
            <div className="headingBtn">
              <div className="d-flex ">
                <Link href="/ads/add">
                  <Button className="customBtn">Add Ads</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Tabs defaultActiveKey={'publishAds'} id="ordersTabs" className="tableTabs" justify>
        <Tab eventKey="publishAds" title={<>Publish Ads </>}>
          <DefaultTable
            api={{
              url: 'getPublishAds',
              body: { status: 'publish' },
            }}
            search={true}
            columns={columns}
            data={getPublishAds}
            loading={Boolean(isLoading)}
            title="Ads"
          />
        </Tab>
        <Tab eventKey="pendingAds" title={<>Pending Ads </>}>
          <DefaultTable
            api={{
              url: 'getPendingAds',
              body: { status: 'pending' },
            }}
            search={true}
            columns={columns}
            data={getPendingAds}
            loading={Boolean(isLoading)}
            title="Ads"
          />
        </Tab>

        <Tab eventKey="expiredAds" title={<>Expired Ads </>}>
          <DefaultTable
            api={{
              url: 'getExpiredAds',
              body: { status: 'expired' },
            }}
            search={true}
            columns={columns}
            data={getExpiredAds}
            loading={Boolean(isLoading)}
            title="Ads"
          />
        </Tab>
        <Tab eventKey="rejectedAds" title={<>Rejected Ads </>}>
          <DefaultTable
            api={{
              url: 'getRejectedAds',
              body: { status: 'rejected' },
            }}
            search={true}
            columns={columns}
            data={getRejectedAds}
            loading={Boolean(isLoading)}
            title="Ads"
          />
        </Tab>
        <Tab eventKey="deletedAds" title={<>Deleted Ads </>}>
          <DefaultTable
            api={{
              url: 'getDeletedAds',
              body: { status: 'deleted' },
            }}
            search={true}
            columns={columns}
            data={getDeletedAds}
            loading={Boolean(isLoading)}
            title="Ads"
          />
        </Tab>
      </Tabs>
      <Modal
        id={'view_modal'}
        title={'Ad View Details'}
        width="95%"
        show={globalState?.showDetail}
        onClose={() => closeModal('showDetail')}
      >
        <div className="container">
          <section className="ads-detail-sec">
            <div className="container">
              <div className="tagcard">
                <strong>{globalState?.adsDetail?.age} YEARS</strong>
                <strong className="normal-f">{globalState?.adsDetail?.category}</strong>
                <strong>
                  <i className="fa fa-map-marker"></i> {globalState?.adsDetail?.city}
                </strong>
                <strong>{globalState?.adsDetail?.status}</strong>
              </div>
              <div className="add-id">
                <span>Ad ID :</span> <strong>{globalState?.adsDetail?.adsNo}</strong>
              </div>
              <div className="details-row">
                <div className="details-left-items">
                  <h1 className="item-title">{globalState?.adsDetail?.title}</h1>
                  <p dangerouslySetInnerHTML={{ __html: globalState?.adsDetail?.description ?? '' }} />
                </div>
                <div className="details-right-items">
                  <div className="coll-to-action-row">
                    <div className="item-card-contact">
                      {globalState?.adsDetail?.is_call && (
                        <Link href={`tel:+91${globalState?.adsDetail?.contact_no}`} className="btntelephone">
                          <i className="fa fa-phone"></i> <span>CALL ME</span>
                        </Link>
                      )}

                      {globalState?.adsDetail?.is_whatsapp && (
                        <Link
                          href={`https://api.whatsapp.com/send/?phone=${globalState?.adsDetail?.contact_no}&amp;text=${globalState?.adsDetail?.contact_no},and I'd like to meet you.`}
                          className="btncontact"
                        >
                          <img
                            loading="lazy"
                            src="/assets/img/whatsapp.webp"
                            width={25}
                            className="whatsapp-img"
                            alt=""
                          />{' '}
                          WHATSAPP
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="gallery-section">
                <div className="row">
                  {globalState?.adsDetail?.ads_images.map((images: any, index: number) => (
                    <div key={index} className="col-md-4">
                      <div className="gallery-box">
                        <div className="gallery-img">
                          <img
                            loading="lazy"
                            src={process.env.REACT_APP_API_UPLOADS + images.image_url}
                            onError={({ currentTarget }) => {
                              currentTarget.onerror = null; // prevents looping
                              currentTarget.src = '/assets/img/no-found.webp';
                            }}
                            alt={globalState?.adsDetail?.title}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </Modal>
      <Modal
        id={'view_modal'}
        title={'Renew Ads'}
        width="85%"
        show={globalState?.renew}
        onClose={() => closeModal('renew')}
      >
        <div className="container">
          <Formik
            enableReinitialize={true}
            initialValues={
              {
                endDateTIme: '',
                startDateTIme: '',
              } as ADS_DATA
            }
            validationSchema={EditFormikSchema}
            onSubmit={async values => {
              const formData: FormData = new FormData();

              for (const key in values) {
                formData.append(key, values[key]);
              }
              formData.append('id', globalState?.adsDetail?.id || '');

              if (request) {
                const req = (await request('updateAds', formData)) as REQUEST;
                if (req.status) {
                  location.reload();
                }
              }
            }}
          >
            {({ handleSubmit, handleChange, values, errors }) => (
              <Form noValidate onSubmit={handleSubmit} id="addForm" className="form-space">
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
                <Row>
                  <Col md={1}>
                    <Button size="sm" type="submit" className="loginBtn customBtn" onClick={() => console.log(errors)}>
                      {loading?.addAds_LOADING ? ButtonLoader() : 'Update'}
                    </Button>
                  </Col>
                </Row>
              </Form>
            )}
          </Formik>
        </div>
      </Modal>
    </div>
  );
}

export default memo(Index);
