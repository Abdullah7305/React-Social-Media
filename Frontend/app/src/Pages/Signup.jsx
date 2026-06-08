import { memo } from 'react';
import CreateAccount from '../Components/CreateAccountForm'

const Signup = () => {
    return (
        <div>
            <CreateAccount />
        </div>
    );
};

export default memo(Signup);