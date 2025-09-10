import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { login } from '../../../store/slices/user';
import { useNavigate } from 'react-router-dom';
import Logo from '../../../assets/media/logo.svg';

const OTP = (props) => {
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
                            <h1>OTP Verification</h1>
                            <p className='d-none'>{props.user ? 'logged In' : 'logged out'}</p>
                            <p>Please enter 4 digit OTP sent to you<br/>On your email fa*********@gmail.com</p>
                            <Formik
                                initialValues={initialValues}
                                validationSchema={validationSchema}
                                onSubmit={handleSubmit}
                            >
                                <Form>
                                    <div className='fieldWrap'>
                                        <label>OTP</label>
                                        <div className='field-4-col'>
                                            <Field className="form-class" type="number" min="1" max="1" name="text" placeholder="0" />
                                            <Field className="form-class" type="number" min="1" max="1" name="text" placeholder="2" />
                                            <Field className="form-class" type="number" min="1" max="1" name="text" placeholder="-" />
                                            <Field className="form-class" type="number" min="1" max="1" name="text" placeholder="-" />
                                        </div>
                                        <ErrorMessage className='errorMessage' name="text" component="div" />
                                    </div>
                                    <div className='fieldWrap fieldOnFooter'>
                                        <button className='submitButton' type="submit">Verify</button>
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

export default OTP;
