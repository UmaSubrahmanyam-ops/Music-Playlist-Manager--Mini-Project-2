import SignupForm from '../components/auth/SignupForm';

const Signup = () => {
    return (
        <div style={{ minHeight: 'calc(100vh - 160px)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #0f0f14 0%, #161622 100%)', padding: '24px' }}>
            <SignupForm />
        </div>
    );
};

export default Signup;