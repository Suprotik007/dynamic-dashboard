import React from 'react';
import Sidebar from '../components/Sidebar';
import Overview from '@/app/overview/page';
import OverviewPage from './OverviewPage';
// import Overview from './Overview';


const PageLayout = () => {
    return (
        <div className='flex w-full  '>
            <Sidebar></Sidebar>
            <OverviewPage></OverviewPage>
  
        </div>
    );
};

export default PageLayout;