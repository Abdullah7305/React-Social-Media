import { memo } from 'react';
import AccountStatus from '../Components/AccountStatus';

const Setting = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Settings</h1>
      
      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Account Privacy</h2>
          <AccountStatus />
        </section>
        
        {/* You can add more settings sections here in the future */}
      </div>
    </div>
  );
};

export default memo(Setting);