import Overview from '@/app/overview/page';
import React from 'react';
import OrderDetails from '../components/OrderDetails';

const OverviewPage = () => {
    return (
        <div className='w-full h-full'>
            <Overview></Overview>
            <OrderDetails></OrderDetails>
        </div>
    );
};

export default OverviewPage;