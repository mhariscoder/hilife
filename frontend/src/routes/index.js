import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { useSelector } from "react-redux";

import Login from "../components/pages/login";
import OTP from "../components/pages/login/otp";
import CreatePassword from "../components/pages/login/createpassword";
import ForgotPassword from "../components/pages/login/forgotpassword";
import ForgotPassword2 from "../components/pages/login/forgotpassword2";
import Home from "../components/pages/home";
import About from "../components/pages/about";
import Ticket from "../components/pages/Ticket/ticket";
import TicketPrint from "../components/pages/Ticket/ticketPrint";
import Speakers from "../components/pages/speakers/speakers";
import Policyeditor from "../components/pages/Policyditor/policyeditor";
import Termscondition from "../components/pages/termscondition/termscondition";
import Order from "../components/pages/order/order";
import Cash from "../components/pages/cashvendor/cash";
import CashDetail from "../components/pages/cashvendor/cashdetail";
import Discount from "../components/pages/discountcode/discount";
import NewsEditor from "../components/pages/newsupdate/newseditor";
import Member from "../components/pages/members/member";
import FaqEditor from "../components/pages/faq/faqeditor";
import FeedbackEditor from "../components/pages/feedback/feedbackeditor";
import Mail from "../components/pages/feedback/mail";
import UserCreationForm from "../components/pages/userinfo/usercreationform";
import SeatingTemplate from "../components/pages/seatingtemplate/index";
import SingleSeating from "../components/pages/seatingtemplate/singleseating";
import MultipleSeating from "../components/pages/seatingtemplate/multipleseating";
import Usercreation from "../components/pages/userinfo/usercreation";
import ProtectedRoutes from "./protected-routes";
import AuthRoutes from "./auth-routes";
import EventCreation from "../components/pages/eventcreation/eventcreation";
import ProfileSetting from "../components/pages/header/profilesetting";
import Report from "../components/pages/reports/report";
import Payment from "../components/pages/payment";
import Reserved from "../components/pages/reserved/reserved";
import FinanceTrack from "../components/pages/financetrack/financetrack";
import Adjustment from "../components/pages/adjustment/adjustment";

const MyRoutes = () => {
  const user = useSelector((state) => state.user.auth);
  return (
    <Router>
      <Routes>
        <Route element={<ProtectedRoutes />}>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/Ticket" element={<Ticket />} />
          <Route path="/ticket-print" element={<TicketPrint />} />
          <Route path="/speakers" element={<Speakers />} />
          <Route path="/Policyeditor" element={<Policyeditor />} />
          <Route path="/Termscondition" element={<Termscondition />} />
          <Route path="/Order" element={<Order />} />
          <Route path="/seating-template" element={<SeatingTemplate />} />
          <Route path="/seating-template/single" element={<SingleSeating />} />
          <Route path="/reserved" element={<Reserved />} />
          <Route path="/finance-track" element={<FinanceTrack />} />
          <Route path="/adjustment" element={<Adjustment />} />
          <Route
            path="/seating-template/multiple"
            element={<MultipleSeating />}
          />
          <Route path="/cash" element={<Cash />} />
          <Route path="/cash-detail" element={<CashDetail />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/discountcode" element={<Discount />} />
          <Route path="/newsupdate" element={<NewsEditor />} />
          <Route path="/members" element={<Member />} />
          <Route path="/faq" element={<FaqEditor />} />
          <Route path="/feedback" element={<FeedbackEditor />} />
          <Route path="/mail/:index" element={<Mail />} />
          <Route path="/userinfo" element={<Usercreation />} />
          <Route path="/eventcreation" element={<EventCreation />} />
          <Route path="/profilesetting" element={<ProfileSetting />} />
          <Route path="/report" element={<Report />} />
        </Route>
        <Route element={<AuthRoutes />}>
          <Route path="/" element={<Login user={user} />} />
          <Route path="/otp" element={<OTP user={user} />} />
          <Route
            path="/create-password"
            element={<CreatePassword user={user} />}
          />
          <Route
            path="/forgot-password"
            element={<ForgotPassword user={user} />}
          />
          <Route
            path="/forgot-password-2"
            element={<ForgotPassword2 user={user} />}
          />
        </Route>
      </Routes>
    </Router>
  );
};

export default MyRoutes;
