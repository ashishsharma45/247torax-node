import React, { useCallback, useEffect, useMemo } from 'react';
import { Col, Row } from 'react-bootstrap';
import styled from 'styled-components';

import { useLoading, useRequest } from '@/components/App';
import { useCommonReducer } from '@/components/App/reducer';
import styles from '@/styles/Components/Dashboard/OrderCount.module.scss';
import { REQUEST } from '@/types/interfaces';

const CountBody = styled.div`
  background: ${(props: any) => props.color || 'white'};
`;
const CountText = styled.span`
  color: ${props => props.color || 'white'};
`;
const CountDetail = styled.div`
  border-top: none;
  border: solid 1px ${props => props.color || 'white'};
`;
function AdsCounter() {
  const { request, loading } = useRequest();
  const { ButtonLoader } = useLoading();
  const { state, dispatch } = useCommonReducer();

  const getDashBoardCount = useCallback(async () => {
    const req = (await request('dashboardCount')) as REQUEST;
    if (req?.status) {
      const resData: any = req.data;
      dispatch({
        pending: resData.pending,
        expired: resData.expired,
        freeAds: resData.freeAds,
        lastWeekExpiredAds: resData.lastWeekExpiredAds,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    getDashBoardCount();
  }, [getDashBoardCount]);

  const isLoading = useMemo(() => loading?.dashboardCount_LOADING, [loading]);

  return (
    <div className={styles.orderCount}>
      <Row>
        {/* API Request Today */}
        <Col xl={3} lg={4} md={4}>
          <div className="card_dashboard_main">
            <CountBody color="green" className="dashboard-card">
              <div className="inner_body">
                <span className={'orderIcon'}>
                  <i className="fa fa-gauge-high"></i>
                </span>
                <div className={'orderText'}>
                  <strong>{isLoading ? <ButtonLoader /> : state.pending}</strong>
                </div>
              </div>
              <div className="card_desc">
                <p>Pending Ads Request Counter</p>
              </div>
            </CountBody>
            <CountDetail className={'countDetail'}>
              <CountText>View Details</CountText>
              <CountText color="green" className={'countIcon'}>
                <i className="fa fa-arrow-right"></i>
              </CountText>
            </CountDetail>
          </div>
        </Col>
        {/* Invalid Posts Today */}
        <Col xl={3} lg={4} md={4}>
          <div className="card_dashboard_main">
            <CountBody className="dashboard-card">
              <div className="inner_body">
                <span className={'orderIcon'}>
                  <i className="fa fa-download"></i>
                </span>
                <div className={'orderText'}>
                  <strong>{isLoading ? <ButtonLoader /> : state.expired}</strong>
                </div>
              </div>
              <div className="card_desc">
                <p>Expired Ads Counter</p>
              </div>
            </CountBody>
            <CountDetail className={'countDetail'}>
              <CountText>View Details</CountText>
              <CountText color="green" className={'countIcon'}>
                <i className="fa fa-arrow-right"></i>
              </CountText>
            </CountDetail>
          </div>
        </Col>
        {/* API Errors Today */}
        <Col xl={3} lg={4} md={4}>
          <div className="card_dashboard_main">
            <CountBody className="dashboard-card">
              <div className={'inner_body'}>
                <span className={'orderIcon'}>
                  <i className="fa fa-triangle-exclamation"></i>
                </span>
                <div className={'orderText'}>
                  <strong>{isLoading ? <ButtonLoader /> : state?.freeAds}</strong>
                </div>
              </div>
              <div className="card_desc">
                <p>Free Ads Counter</p>
              </div>
            </CountBody>
            <CountDetail className={'countDetail'}>
              <CountText>View Details</CountText>
              <CountText color="green" className={'countIcon'}>
                <i className="fa fa-arrow-right"></i>
              </CountText>
            </CountDetail>
          </div>
        </Col>
        <Col xl={3} lg={4} md={4}>
          <div className="card_dashboard_main">
            <CountBody className="dashboard-card">
              <div className={'inner_body'}>
                <span className={'orderIcon'}>
                  <i className="fa fa-briefcase-medical"></i>
                </span>
                <div className={'orderText'}>
                  <strong>{isLoading ? <ButtonLoader /> : state.lastWeekExpiredAds}</strong>
                </div>
              </div>
              <div className="card_desc">
                <p>Last Week Expired Ads</p>
              </div>
            </CountBody>
            <CountDetail className={'countDetail'}>
              <CountText>View Details</CountText>
              <CountText color="green" className={'countIcon'}>
                <i className="fa fa-arrow-right"></i>
              </CountText>
            </CountDetail>
          </div>
        </Col>
      </Row>
    </div>
  );
}

export default AdsCounter;
