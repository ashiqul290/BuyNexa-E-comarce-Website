import { FaFacebookF, FaYoutube, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  let payments = [
       "COD",
              "Visa",
              "MasterCard",
              "American Express",
              "Easy Monthly Installments",
              "bKash",
              "Nagad",
              "Rocket",
              "Rainbow",
  ]
  return (
    <footer className="text-gray-900 bg-gray-300 py-10 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
        {/* Payment Methods */}
        <div>
          <h3 className="text-black text-lg font-semibold mb-4">Payment Methods</h3>
          <div className="flex flex-wrap gap-2">
            {
            payments.map((method, i) => (
              <>
            
              <span key={i} className="bg-gray-200 font-medium px-3 py-1 rounded-md text-sm">
                {method}
              </span>
              </>
            ))}
          </div>
        </div>

        {/* Verified by */}
        <div>
          <h3 className="text-black text-lg font-semibold mb-4">Verified by</h3>
          <p className="bg-gray-200 font-medium inline-block px-4 py-2 rounded-md">BuyNexa</p>
          <p className="mt-3 text-sm">
            DBID: <span className="text-black font-medium">304903094</span>
          </p>
        </div>

        {/* Daraz International */}
        <div>
          <h3 className="text-black text-lg font-semibold mb-4">BuyNexa International</h3>
          <ul className="space-y-1">
            <li>pk Pakistan (pk)</li>
            <li>🇧🇩 Bangladesh (bd)</li>
            <li>🇱🇰 Sri Lanka (lk)</li>
            <li>🇲🇲 Myanmar (mm)</li>
            <li>🇳🇵 Nepal (np)</li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h3 className="text-black font-medium text-lg  mb-4">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <a href="#" className="text-blue-500">
              <FaFacebookF />
            </a>
            <a href="#" className="text-red-500">
              <FaYoutube />
            </a>
            <a href="#" className="text-sky-400">
              <FaTwitter />
            </a>
            <a href="#" className="text-pink-500">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-400 mt-10 pt-6 text-center text-sm text-gray-800 font-medium">
        © {new Date().getFullYear()} BuyNexa International. All rights reserved.
      </div>
    </footer>
  );
}
