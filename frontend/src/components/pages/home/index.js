import React from 'react'
import { useDispatch } from 'react-redux';
import { logout } from '../../../store/slices/user';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import Header from '../dashboard/header';
import Horizontalchart from '../dashboard/chart';
import Horizontalchart2 from '../dashboard/chart2';
import Card from '../dashboard/card';
import TableComponent from '../table/table';
import Sidebar from '../leftsidebar/sidebar';
import CardNav from '../Cardbar/cardnav';
import Ticket from '../Ticket/ticket';
const Home = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogout = () => {
        // Handle logout logic here
        dispatch(logout());
        navigate('/'); // Navigate to the root or login page
    };
    return (
        <>
            <Header/>
            <Sidebar/>
            <div className="main__container_appbody_wrap">                
                <div className="appbody__main_container">
                <div className="appbody__card_wrap">
                    <Card/>
                </div>
                <div className="appbody__chart_wrap">
                    <div className="appbody__chart_left_col">
                        <Horizontalchart />
                    </div>
                    <div className="appbody__chart_right_col">
                        <Horizontalchart2 />
                    </div>
                </div>
                <div className="appbody__table_wrap homePage">
                    <TableComponent/>
                </div>

                </div>
                <CardNav/>
            </div>
            
        </>
    )
}

export default Home