import React, { memo, useCallback, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { Col, Container, Row } from 'react-bootstrap';

import { useApp, useRequest } from '@/components/App';
import { BLOG_DATA, REQUEST } from '@/types/interfaces';
import { SimpleLoader } from '@/components/App/Loader';
import styles from '@/styles/Components/Blogs/BlogDetail.module.scss';

function Index(data: any) {
  const { query } = useRouter();
  const { state: globalState, dispatch: globalDispatch } = useApp();
  const { request } = useRequest();
  const getBlogDetail = useCallback(async () => {
    const res: any = (await request('GET_BLOG_DETAILS', { slug: query.slug })) as REQUEST;
    if (res?.data) {
      const resData: any = res.data?.blog;
      const latestBlog: any = res.data?.latestBlog;

      globalDispatch({
        latest: latestBlog,
        adsDetail: {
          ...(resData as any),
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query?.slug]);

  useEffect(() => {
    if (query.slug) {
      getBlogDetail();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.slug]);

  return !globalState?.adsDetail ? (
    <SimpleLoader />
  ) : (
    <>
      <section className={styles.BlogDetailPage}>
        <Container>
          <Row>
            <Col md={9}>
              <div className={styles.BlogDtlCont}>
                <div className={styles.BlogImg}>
                  <img loading="lazy" src={globalState?.adsDetail.image} alt={globalState?.adsDetail?.title} />
                </div>
                <h1>{globalState?.adsDetail?.title}</h1>
                <p dangerouslySetInnerHTML={{ __html: globalState?.adsDetail?.short_description ?? '' }}></p>
                <p dangerouslySetInnerHTML={{ __html: globalState?.adsDetail?.long_description ?? '' }}></p>
              </div>
            </Col>
            <Col md={3}>
              <div className={styles.rightSideWrap}>
                <h4>Latest Post</h4>
                <div className={styles.LatestPost}>
                  {globalState?.latest?.map((blog: BLOG_DATA, index: number) => (
                    <div key={index} className={styles.blogBox}>
                      <div className={styles.blogImg}>
                        <img loading="lazy" src={blog.image} alt={blog.title} />
                      </div>
                      <div className={styles.blogCont}>
                        <Link href={`${blog.slug}`}>{blog.title}</Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className={styles.TopCategoryBlog}>
                <h4>Top call Girl</h4>
                <ul>
                  <li>
                    <Link href="/escorts/Chennai">Call Girls in Chennai</Link>
                  </li>
                  <li>
                    <Link href="/escorts/mumbai">Call Girls in Mumbai</Link>
                  </li>
                  <li>
                    <Link href="/escorts/Hyderabad">Call Girls in Hyderabad</Link>
                  </li>
                  <li>
                    <Link href="/escorts/udaipur">Call Girls in Udaipur</Link>
                  </li>
                  <li>
                    <Link href="/escorts/bangalore">Call Girls in Bangalore</Link>
                  </li>
                  <li>
                    <Link href="/escorts/pune">Call Girls in Pune</Link>
                  </li>
                  <li>
                    <Link href="/escorts/jaipur">Call Girls in Jaipur</Link>
                  </li>
                </ul>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

// Index.auth = false;
export default memo(Index);
