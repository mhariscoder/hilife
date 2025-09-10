import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { login } from '../../../store/slices/user';
import { useNavigate } from 'react-router-dom';
import Logo from '../../../assets/media/logo.svg';

const ForgotPassword2 = (props) => {
    const initialValues = {
        email: '',
        password: '',
    };

    const validationSchema = Yup.object().shape({
        email: Yup.string().email('Invalid email').required('Email is required'),
        password: Yup.string().required('Password is required'),
    });

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const handleSubmit = (values, { setSubmitting }) => {
        // Handle login logic here
        dispatch(login(true))
        navigate('/home');
        setSubmitting(false);
    };

    return (
        <div className='App bodyLogin'>
            <div className="container">
                <div className='landingWrapper'>
                    <div className='landingRow'>
                        <div className='landingCol'>
                            <img className='logo' src={Logo} alt="" />
                            <h1>Forgot Password</h1>
                            <p className='d-none'>{props.user ? 'logged In' : 'logged out'}</p>
                            <p>We have sent you an email where you can find a link to reset your password</p>
                            <h5><span>Or if you got remember</span></h5>
                            <Formik
                                initialValues={initialValues}
                                validationSchema={validationSchema}
                                onSubmit={handleSubmit}
                            >
                                <Form>
                                    <div className='fieldWrap fieldOnFooter'>
                                        <button className='submitButton' type="submit">Login</button>
                                    </div>
                                </Form>
                            </Formik>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword2;
