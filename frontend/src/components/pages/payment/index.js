import React, { useEffect } from "react";
import Header from "../cashheader/headerInner";
import Sidebar from "../leftsidebar/sidebar";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { getData } from "../../../services/data";
import { addMinutes } from "date-fns";
import "./payment.css";

const Payment = () => {

    const invoiceNo = useSelector((state) => state.cart.invoiceNo);
    const ticketsPurchased = useSelector(state => state.cart.items).length;
    const paymentPage = useSelector((state) => state.cart.paymentPage);
    const paymentPageCreatedAt = useSelector(
        (state) => state.cart.paymentPageCreatedAt
    );
    const navigate = useNavigate();
    if (invoiceNo) {
        let x = setInterval(() => {
            getData("invoices/" + invoiceNo).then((res) => {
                if (res.data.is_paid_status_code === 1) {
                    navigate("/cash-detail" + '?ticketsPurchased=' + ticketsPurchased);
                    clearInterval(x);
                } else if (res.data.is_paid_status_code === 2) {
                    navigate("/cash?payment=false");
                    clearInterval(x);
                }
            });
        }, 500);
    }

    // useEffect(() => {

    // return clearInterval(x);
    // }, []);

    useEffect(() => {
        if (
            addMinutes(new Date(paymentPageCreatedAt), 5).getTime() >
            new Date(Date.now()).getTime()
        ) {
            navigate("/cash");
        }
    }, [navigate, paymentPage, paymentPageCreatedAt]);

    return (
        <div className="payment__vander_main">
            <Sidebar />
            <div className="content-container drawer-container"></div>
            <div className="page__container_wrapper">
                <div className="heading-container">
                    <h2 className="payment-heading">Pay now</h2>
                </div>
                <div className="payment-form">
                    {
                        paymentPage && paymentPage !== null ? (
                            <iframe title="Pay now." color="white" srcDoc={paymentPage} className="w-full h-[calc(100vh-160px)]" />
                        ) : (
                            <div>
                                Something went wrong!
                                <Link href={"/"}>Go to Home</Link>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    );
};

export default Payment;
