import React, { useState } from "react";
import "./headerInner.css";
import profileImage from "./profile.jpg";
import cartIcon from "./bag-2.svg";
import "font-awesome/css/font-awesome.css";
import { useDispatch, useSelector } from "react-redux";
import {
  calculateTotalAfterAction,
  removeFromCart,
  setInvoice,
  setPaymentPage,
} from "../../../store/slices/cart";
import { useNavigate } from "react-router-dom";
import { postData } from "../../../services/data";
import { showError } from "../../../helpers/toast";

const HeaderInner = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const cartItems = useSelector((state) => state.cart.items);
  const subTotal = useSelector((state) => state.cart.subTotal);
  const vat = useSelector((state) => state.cart.vat);
  const discount = useSelector((state) => state.cart.discount_amount);
  const appliedDiscount = useSelector((state) => state.cart.discount);
  const currency = useSelector((state) => state.cart.currency);
  const eventId = useSelector((state) => state.cart.eventId);
  const eventVat = useSelector((state) => state.cart.eventVat);
  const user = useSelector((state) => state.user.data);
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const openDrawer = () => {
    setIsDrawerOpen(true);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };
  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const handleSubmitCart = () => {
    postData('invoices', undefined, {
      event_id: eventId,
      is_paid: false,
      is_paid_status_code: -1,
      tax_percentage: eventVat,
      sub_total: subTotal,
      tax: vat,
      total: subTotal + vat - discount,
      created_by: user.id,
      payment_type: "app",
      chairs: cartItems.map((item) => item.ticket),
      payment_gateway_response: "Payment successful",
      discount_id: appliedDiscount.id ?? null,
      discount_amount: discount,
      is_discount: !!appliedDiscount.id,
    })
      .then((res) => {
        if (res.status === 201) {
          dispatch(setInvoice(res.data.invoice_no));
          postData("fac/redirect", undefined, {
            invoice_no: res.data.invoice_no,
            total: res.data.total,
          }).then((resp) => {
            dispatch(setPaymentPage(resp.data.RedirectData));
            navigate("/payment");
          });
        }
      })
      .catch((err) => {
        showError(err.response?.data?.error ?? err?.message);
      });
  }

  return (
    <div className="headerInner_main_container">
      <div className="headerInner__main_wrap">
        <div className="left">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input
            className="search-input"
            type="text"
            placeholder="Search Now..."
          />
        </div>
        <div className="right">
          <img
            className="cartIcon_btn"
            src={cartIcon}
            onClick={toggleDrawer}
            alt=""
          />
          <i className="fa-regular fa-bell notification"></i>
          <img className="profile-picture" src={profileImage} alt="pic" />
        </div>
      </div>
      {isDrawerOpen && (
        <div className="drawer__cart_box">
          <table>
            <thead>
              <tr>
                <th>
                  <strong>Ticket No:</strong>
                </th>
                <th>
                  <strong>Section</strong>
                </th>
                <th>
                  <strong>Row</strong>
                </th>
                <th>
                  <strong>Seat:</strong>
                </th>
                <th>
                  <strong>Price:</strong>
                </th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.ticket}>
                  <td>{item.ticket}</td>
                  <td>{item.section}</td>
                  <td>{item.row}</td>
                  <td>{item.seat}</td>
                  <td>{item.price}</td>
                  <td>
                    <i
                      onClick={() =>
                        dispatch(
                          calculateTotalAfterAction({
                            action: removeFromCart,
                            data: item.ticket,
                          })
                        )
                      }
                      className="fa fa-times-circle-o cursor-pointer"
                      aria-hidden="true"
                    ></i>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cart__drawer_totals_wrap">
            <div className="cart__drawer_subTotal">
              <strong>Subtotal:</strong> {currency}
              {subTotal}
            </div>
            <div className="cart__drawer_discount">
              <strong>Discount:</strong> {currency}
              {discount}
            </div>
            <div className="cart__drawer_vat">
              <strong>VAT:</strong> {currency}
              {vat}
            </div>
            <div className="cart__drawer_totals">
              <strong>Total:</strong> {currency}
              {subTotal + vat - discount}
            </div>
          </div>
          <div className="cart__drawer_btn_box">
            <button onClick={closeDrawer} className="cart__drawer_reserve">
              Reserve
            </button>
            <button onClick={() => {
              handleSubmitCart();
              closeDrawer();
            }} className="cart__drawer_buyTicket">Buy Ticket</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeaderInner;
