import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { login } from '../../../store/slices/user';
import { useNavigate } from 'react-router-dom';
import Logo from '../../../assets/media/logo.svg';
import iconHidden from '../../../assets/media/icon-hidden.svg';

const CreatePassword = (props) => {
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
                            <h1>Create Password</h1>
                            <p className='d-none'>{props.user ? 'logged In' : 'logged out'}</p>
                            <Formik
                                initialValues={initialValues}
                                validationSchema={validationSchema}
                                onSubmit={handleSubmit}
                            >
                                <Form>
                                    <div className='fieldWrap'>
                                        <label>New password</label>
                                        <div className='fieldWidIcon'>
                                            <Field className="form-class" type="password" name="password" value="123456789" />
                                            <img className='fieldIcon' src={iconHidden} alt="" />
                                        </div>
                                        <ErrorMessage className='errorMessage' name="email" component="div" />
                                    </div>
                                    <div className='fieldWrap'>
                                        <label>Confirm Password</label>
                                        <div className='fieldWidIcon'>
                                            <Field className="form-class" type="password" name="password" value="123456789" />
                                            <img className='fieldIcon' src={iconHidden} alt="" />
                                        </div>
                                        <ErrorMessage className='errorMessage' name="password" component="div" />
                                    </div>
                                    <div className='fieldWrap fieldOnFooter'>
                                        <button className='submitButton' type="submit">Create Password</button>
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

export default CreatePassword;
