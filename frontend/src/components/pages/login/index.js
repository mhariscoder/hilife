import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Logo from '../../../assets/media/logo.svg';
import iconHidden from '../../../assets/media/icon-hidden.svg';
import { Link } from 'react-router-dom';
import { login } from '../../../services/auth';

const Login = (props) => {
    const initialValues = {
        emailOrPhone: '',
        password: '',
    };

    const validationSchema = Yup.object().shape({
        emailOrPhone: Yup.string().email('Invalid email').required('Email is required'),
        password: Yup.string().required('Password is required'),
    });

    const handleSubmit = (values, { setSubmitting }) => {
        login(values);
        setSubmitting(false);
    };

    return (
        <div className='App bodyLogin'>
            <div className='bodyLoginCuts'></div>
            <div className="container">
                <div className='landingWrapper'>

                    <div className='landingRow'>
                        <div className='landingCol'>
                            <img className='logo' src={Logo} alt="" />
                            <h1>My Custom App</h1>
                            <p className='d-none'>{props.user ? 'logged In' : 'logged out'}</p>
                            <Formik
                                initialValues={initialValues}
                                validationSchema={validationSchema}
                                onSubmit={handleSubmit}
                            >
                                <Form>
                                    <div className='fieldWrap'>
                                        <label>User Id</label>
                                        <Field className="form-class" type="text" name="emailOrPhone" />
                                        <ErrorMessage className='errorMessage' name="emailOrPhone" component="div" />
                                    </div>
                                    <div className='fieldWrap'>
                                        <label>Password</label>
                                        <div className='fieldWidIcon'>
                                            <Field className="form-class" type="password" name="password" />
                                            <img className='fieldIcon' src={iconHidden} alt="" />
                                        </div>
                                        <ErrorMessage className='errorMessage' name="password" component="div" />
                                    </div>
                                    <div className='fieldWrap fW2col'>
                                        <div className='fWleft'>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" />
                                                <label className="form-check-label" htmlFor="flexCheckDefault">Remember Me</label>
                                            </div>
                                        </div>
                                        {/* <div className='fWright'>
                                            <Link to={'/forgot-password'} className='login-page-link'>Forgot Password?</Link>
                                        </div> */}
                                    </div>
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

export default Login;
