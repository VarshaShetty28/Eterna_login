
const Footer = ({ onSignUpClick }) => {
  return (
    <div className="text-center mt-6">
      <p className="text-gray-600">
        Don't have an account?{' '}
        <span 
          className="text-black font-medium hover:underline transition-all duration-200 cursor-pointer"
          onClick={onSignUpClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSignUpClick && onSignUpClick();
            }
          }}
        >
          Sign Up
        </span>
      </p>
    </div>
  );
};

export default Footer;