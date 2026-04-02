import { useRouter } from 'next/router';
import React, { memo, useState } from 'react';
import Link from 'next/link';

import { useApp, useRequest } from '@/components/App';
import { toastr } from '@/utils/sweetalert';
import { REQUEST } from '@/types/interfaces';

const SideMenu = () => {
  const { state, dispatch } = useApp();
  const { asPath } = useRouter();

  const { request } = useRequest();
  const [fileData, setfileData] = useState<{
    file: File | null;
    preView: string;
  }>({
    file: null,
    preView: state?.user?.image ? state?.user?.image : 'assets/img/user.webp',
  });
  const onFileChange = async (event: any) => {
    const file = event.target.files[0];
    const fileTypes = ['image/png', 'image/jpg', 'image/jpeg', 'image/bmp'];
    if (!fileTypes.includes(file.type)) return toastr('InvalidImage', 'warning');
    const formData: FormData = new FormData();
    formData.append('image', file, file.name);
    const res = (await request('updateUser', formData)) as REQUEST;
    if (res?.status) {
      setfileData({
        file: file,
        preView: URL.createObjectURL(file),
      });
      dispatch({ user: res.data });
    }
  };
  return (
    <>
      <div className="col-md-12 col-lg-2">
        <div className="dashboard-leftbar">
          <div className="dashboard-menu">
            <div className="user-profile">
              <div className="user-img-upload">
                <div className="user-profile-img">
                  <img
                    loading="lazy"
                    onError={({ currentTarget }) => {
                      currentTarget.onerror = null; // prevents looping
                      currentTarget.src = '/assets/img/no-image.webp';
                    }}
                    src={fileData.preView}
                    alt="profile avatar"
                  />
                </div>
                <div className="edit_icon">
                  <input
                    accept="image/png, image/gif, image/jpeg, image/jpg, image/bmp"
                    className={'form-control '}
                    id="chooseProfilePicture"
                    type="file"
                    onChange={onFileChange}
                    style={{ display: 'none' }}
                  />
                  <label
                    htmlFor="chooseProfilePicture"
                    className="form-label position-absolute uploadImgBtn rounded-circle p-1 m-0 d-flex align-items-center justify-content-center bottom-0 end-0 mb-md-1 me-md-1"
                  >
                    <i style={{ color: '#fff', fontSize: '12px' }} className="fa fa-pencil"></i>
                  </label>
                </div>
              </div>
              <div className="user-name">
                <p>Hello</p>
                <h5>{state?.user.name}</h5>
              </div>
            </div>
            <ul>
              <li>
                <Link href="/dashboard" className={`${asPath === '/dashboard' ? 'active' : ''}`}>
                  Dashboard{' '}
                  <span>
                    <img loading="lazy" src="/assets/img/arrow-right.webp" alt="arrow-right" />
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/ads" className={`${asPath === '/ads' ? 'active' : ''}`}>
                  Ads{' '}
                  <span>
                    <img loading="lazy" src="/assets/img/arrow-right.webp" alt="arrow-right" />
                  </span>
                </Link>
              </li>
              {/* <li>
                <Link href="/products" className={`${asPath === '/products' ? 'active' : ''}`}>
                  Products{' '}
                  <span>
                    <img loading="lazy" src="/assets/img/arrow-right.webp" alt="arrow-right" />
                  </span>
                </Link>
              </li> */}
              {/* <li>
                <Link href="/credits" className={`${asPath === '/credits' ? 'active' : ''}`}>
                  Credits{' '}
                  <span>
                    <img loading="lazy" src="/assets/img/arrow-right.webp" alt="arrow-right" />
                  </span>
                </Link>
              </li> */}
              <li>
                <Link href="/profile" className={`${asPath === '/profile' ? 'active' : ''}`}>
                  Account Setting{' '}
                  <span>
                    <img loading="lazy" src="/assets/img/arrow-right.webp" alt="arrow-right" />
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/change-password" className={`${asPath === '/change-password' ? 'active' : ''}`}>
                  Change Password{' '}
                  <span>
                    <img loading="lazy" src="/assets/img/arrow-right.webp" alt="arrow-right" />
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(SideMenu);
