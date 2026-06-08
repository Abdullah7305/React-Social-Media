import { memo } from 'react';
import LoginForm from '../Components/LoginForm'

const Login = () => {
    return (
        <div>
            <LoginForm />
        </div>
    );
};

export default memo(Login);