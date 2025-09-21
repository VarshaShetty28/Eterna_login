import logo from "../assets/images/google_icon.png";

export default function Button({ text, primary, google }) {
  return (
    <button
      className={`w-full py-2 rounded-md text-sm mt-2
        ${primary ? "bg-black text-white font-semibold hover:bg-gray-900" : ""}
        ${google ? "flex justify-center items-center border border-gray-300 text-black hover:bg-gray-100 gap-2" : ""}
      `}
    >
      {google && (
        <img src={logo} alt="Google" className="w-8 h-6" />
      )}
      {text}
    </button>
  );
}