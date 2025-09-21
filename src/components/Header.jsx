
const Header = ({ title, subtitle, showBranding = true }) => {
  return (
    <div className="text-center mb-8">
      {showBranding && (
        <div className="flex items-center justify-end mb-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
              <div className="text-white text-xs font-bold">C</div>
            </div>
            <span className="text-xl font-bold text-gray-900">Cogie</span>
          </div>
        </div>
      )}
      
      {title && (
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
          {title}
        </h2>
      )}
      
      {subtitle && (
        <p className="text-gray-600">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default Header;