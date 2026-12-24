import React, { type ReactNode } from 'react';
import { translate } from '@docusaurus/Translate';
import IconHome from '@theme/Icon/Home';
import styles from './styles.module.css';

export default function HomeBreadcrumbItem(): ReactNode {
  return (
    <li className='breadcrumbs__item'>
      <a
        aria-label={translate({
          id: 'theme.docs.breadcrumbs.home',
          message: 'Home page',
          description: 'The ARIA label for the home page in the breadcrumbs'
        })}
        className='breadcrumbs__link'
        href='/'
      >
        <IconHome className={styles.breadcrumbHomeIcon} />
      </a>
    </li>
  );
}
