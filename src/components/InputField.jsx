import { EyeIcon} from '@heroicons/react/24/outline';

export default function InputField({ label, type, placeholder, isPassword }) {
  return (
    <div className="mb-5">
      <label className="text-sm font-medium block mb-1">{label}</label>
      <div className="relative">
        <input
          type={type}
          placeholder={placeholder}
          className="w-full px-4 py-2 text-sm border border-gray-300 bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
        />
        {isPassword && (
          <span className="absolute top-2 right-3 text-gray-500 text-xs cursor-pointer">
             <EyeIcon className="h-4 w-4" />
          </span>
        )}
      </div>
    </div>
  );
}