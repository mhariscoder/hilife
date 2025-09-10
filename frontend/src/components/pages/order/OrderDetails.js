// OrderDetails.js
import React from 'react';
import profileImage from '../header/profile.jpg';

const OrderDetails = ({ order, onClose }) => {
  return (
    <div className='order__detaials_main_wrap'>
        <div className='order__detaials_header'><h2><span onClick={onClose}>←</span>Order Details</h2></div>
    <div className="order-details">
        <div className='user__orderDetails_wrap'>
            <div className='user__detail_col_box'>
            <div className='user_img_wrap'>
                <img className="profile-picture" src={profileImage} alt="pic" />
            </div>
            
            <ul className='user__orderDetails_list'>
                <li>Order ID: <strong>{order.orderId}</strong></li>
                <li>Order Date: <strong>{order.orderDate}</strong></li>
                <li>Customer Name: <strong>{order.customerName}</strong></li>
                <li>Phone Number: <strong>{order.customerPhone}</strong></li>
                <li>No. Of Tickets: <strong>{order.ticketsCounts}</strong></li>
                <li>Gateway: <strong>{order.paymentGateway}</strong></li>
                <li>Event Name: <strong>{order.eventName}</strong></li>
                <li>Cash Vendor: <strong>{order.customerName}</strong></li>
           </ul>
            </div>
           <div className='printInvoice__btn'>Print Invoice</div>
        </div>
       <div className='tickets__details_wrap'>
        <div className='header__main_box'><h2>Ticket Details</h2> <div className='cancelBtn_ticket'>Cancel Order</div></div>
        
            <table >
                <thead>
                    <th><strong>Ticket No:</strong></th>
                    <th><strong>Type:</strong></th>
                    <th><strong>Section:</strong></th>
                    <th><strong>Row:</strong></th>
                    <th><strong>Seat:</strong></th>
                    <th><strong>Subtotal:</strong></th>
                    <th><strong>Discount:</strong></th>
                    <th><strong>VAT:</strong></th>
                    <th> <strong>Total:</strong></th>
                </thead>
                <tbody>
                {order.tickets.map((ticket, index) => (
                    <tr key={index}>
                        <td>{ticket.ticketNo}</td>
                        <td>{ticket.type}</td>
                        <td>{ticket.section}</td>
                        <td>{ticket.row}</td>
                        <td>{ticket.seat}</td>
                        <td>{ticket.subtotal}</td>
                        <td>{ticket.discount}</td>
                        <td>{ticket.vat}</td>
                        <td> {ticket.total}</td>
                        </tr>
                ))}
               
                    </tbody>         
            </table>
       
        <div className='ticket__detail_footer'>
            <div className='btn_box_col'>
                <div className='btn_box_btn_print_ticket'>Print Tickets</div>
                <div className='btn_box_btn_resend_ticket'>Resend Ticket</div>
            </div>
            <div className='total__cal_col'>
                <ul>
                    <li>Subtotal <strong>$1200.00</strong></li>
                    <li>Discount <strong>$100.00</strong></li>
                    <li>VAT <strong>$100.00</strong></li>
                    <li>Total Amount <strong>$1100.00</strong></li>
                </ul>
            </div>
        </div>
       </div>
    </div>
    </div>
  );
};

export default OrderDetails;
