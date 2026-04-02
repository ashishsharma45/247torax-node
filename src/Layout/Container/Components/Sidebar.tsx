import React from 'react';

import SidebarItem from './SidebarItem';
const sideBarRoutes = [
  {
    title: 'Dashboard',
    url: '/dashboard',
    iconName: 'fa-solid fa-gauge',
  },
  {
    title: 'User',
    url: '/user',
    iconName: 'fa-solid fa-users',
  },

  {
    title: 'Topups',
    url: '/topups',
    iconName: 'fa-solid fa-receipt',
  },

  {
    title: 'Ads',
    url: '/ads',
    iconName: 'fa-brands fa-adversal',
  },
  {
    title: 'Blogs',
    url: '/blogs',
    iconName: 'fa-solid fa-receipt',
  },
  {
    title: 'Contact us',
    url: '/contact-us',
    iconName: 'fa-brands fa-adversal',
  },
  {
    title: 'Profile',
    url: '/profile',
    iconName: 'fa-solid fa-user',
  },
  {
    title: 'Change Password',
    url: '/change-password',
    iconName: 'fa-brands fa-lock',
  },
];
function Sidebar() {
  return (
    <div className="layoutMenuFixed">
      <div className="menuList">
        <ul>
          {sideBarRoutes.map((item, idx) => (
            <SidebarItem key={idx} title={item.title} url={item.url} iconName={item.iconName} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;
