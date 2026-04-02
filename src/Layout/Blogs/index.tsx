import React, { memo, useState, useCallback, useEffect, useMemo } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import InfiniteScroll from 'react-infinite-scroll-component';
import Link from 'next/link';

import { BLOG_DATA, REQUEST } from '@/types/interfaces';
import { useLoading, useRequest } from '@/components/App';

import 'react-responsive-carousel/lib/styles/carousel.min.css'; // requires a loader
import { formatDate } from '@/utils/dateHelper';
import styles from '@/styles/Components/Blogs/Blogs.module.scss';

function Index() {
  const { loading, request } = useRequest();
  const [page, setPage] = useState(1);
  const { ButtonLoader } = useLoading();
  const [data, setData]: any = useState([]);
  const [latest, setLatest]: any = useState([]);
  const [hasMore, setHasMore] = useState(true);

  const initialize = useCallback(
    async (page: number) => {
      const req: any = (await request('GET_BLOG', {
        limit: 5,
        page,
      })) as REQUEST;
      if (req?.status) {
        const newBlogs = req?.data?.blog?.result ?? [];
        if (page === 1) {
          setData(newBlogs);
          setLatest(req?.data?.latestBlog);
        } else {
          setData((prev: any) => [...prev, ...newBlogs]);
        }
        // If less than limit, no more data
        if (newBlogs.length < 5) {
          setHasMore(false);
        }
      } else {
        setHasMore(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useEffect(() => {
    if (page === 1) {
      setHasMore(true);
    }
    initialize(page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const fetchMoreData = () => {
    setPage(prevPage => prevPage + 1);
  };

  const children = useMemo(() => {
    if (data && data?.length === 0) return <span>There is no events found.</span>;
    return (
      <>
        {data?.map((blog: BLOG_DATA) => (
          <div key={blog.id} className={styles.blogBox}>
            <div className={styles.blogImg}>
              <img loading="lazy" src={blog.image} alt={blog.title} />
            </div>
            <div className={styles.blogCont}>
              <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
              <p dangerouslySetInnerHTML={{ __html: blog?.short_description ?? '' }}></p>
              <div className={styles.avatarWrap}>
                <div className={styles.avatardtl}>
                  <div className={styles.avatarImg}>
                    <img loading="lazy" src="assets/img/avatar.png" alt="Profile Image" />
                  </div>
                  <div className={styles.avatarName}>
                    <h5>{blog.author_name}</h5>
                  </div>
                </div>
                <div className={styles.dateWrap}>
                  <p>{formatDate(blog.event_date)}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </>
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);
  const isLoading = useMemo(() => loading?.GET_BLOG_LOADING, [loading]);

  console.log({ data, page });
  return (
    <>
      <section className={styles.blogpage}>
        <div className={styles.blogpagewrap}>
          <Container>
            <div className={styles.blogInnerList}>
              <Row>
                <Col md={9}>
                  <div className={styles.blogMainTitle}>
                    <h3>Blog</h3>
                  </div>
                  <div className={styles.bloglist} id="scrollableDiv">
                    <InfiniteScroll
                      dataLength={data?.length} //This is important field to render the next data
                      next={fetchMoreData}
                      hasMore={hasMore}
                      loader={isLoading ? ButtonLoader({ color: '#101828' }) : null}
                      refreshFunction={() => {
                        setPage(1);
                      }}
                    >
                      {children}
                    </InfiniteScroll>
                  </div>
                </Col>
                <Col md={3}>
                  <div className={styles.rightSideWrap}>
                    <h4>Latest Post</h4>
                    <div className={styles.LatestPost}>
                      {latest.map((blog: BLOG_DATA, index: number) => (
                        <div key={index} className={styles.blogBox}>
                          <div className={styles.blogImg}>
                            <img loading="lazy" src={blog.image} alt={blog.title} />
                          </div>
                          <div className={styles.blogCont}>
                            <Link href={`blogs/${blog.slug}`}>{blog.title}</Link>
                          </div>
                        </div>
                      ))}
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
                  </div>
                </Col>
              </Row>
            </div>
          </Container>
        </div>
      </section>
    </>
  );
}

export default memo(Index);
