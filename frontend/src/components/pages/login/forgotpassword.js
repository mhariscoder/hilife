import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Logo from '../../../assets/media/logo.svg';
import { SENDRESETOTP } from '../../../constants/api-routes';


const ForgotPassword = (props) => {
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
        // dispatch(login(true))
        navigate(SENDRESETOTP);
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
                            <p>To reset your password enter your registered email id</p>
                            <Formik
                                initialValues={initialValues}
                                validationSchema={validationSchema}
                                onSubmit={handleSubmit}
                            >
                                <Form>
                                    <div className='fieldWrap'>
                                        <label>Email</label>
                                        <Field className="form-class" type="email" name="email" />
                                        <ErrorMessage className='errorMessage' name="email" component="div" />
                                    </div>
                                    <div className='fieldWrap fieldOnFooter'>
                                        <button className='submitButton' type="submit">Submit</button>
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

export default ForgotPassword;
