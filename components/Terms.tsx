export default function Terms() {
    return (
      <div className="max-w-5xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-gray-100">
  
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Terms & Conditions
        </h2>
  
        <p className="text-gray-600 text-center mb-10">
          Please review the following guidelines before using our platform.
          These terms are aligned with Canadian real estate and privacy regulations.
        </p>
  
        <div className="space-y-8">
  
          {/* Section 1 */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              1. Legal Compliance
            </h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                All property listings must comply with Canadian federal and provincial real estate laws.
              </li>
              <li>
                Users must ensure they have the legal authority to list or advertise a property.
              </li>
              <li>
                Fraudulent, illegal, or misleading content is strictly prohibited.
              </li>
            </ul>
          </div>
  
          {/* Section 2 */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              2. Seller Responsibilities
            </h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                Sellers must provide accurate, truthful, and up-to-date property information.
              </li>
              <li>
                All images, descriptions, and prices must reflect the actual condition of the property.
              </li>
              <li>
                The platform reserves the right to remove any listing that violates these rules.
              </li>
            </ul>
          </div>
  
          {/* Section 3 */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              3. Buyer Responsibilities
            </h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                Buyers are responsible for verifying all listing details before making decisions.
              </li>
              <li>
                The platform does not guarantee the accuracy of seller-provided information.
              </li>
              <li>
                Any agreements or transactions occur directly between buyer and seller.
              </li>
            </ul>
          </div>
  
          {/* Section 4 */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              4. Privacy & Data Protection
            </h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                All personal data is handled in accordance with Canada’s PIPEDA privacy regulations.
              </li>
              <li>
                User information will never be shared without consent.
              </li>
              <li>
                We implement industry-standard security measures to protect user data.
              </li>
            </ul>
          </div>
  
          {/* Section 5 */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              5. Platform Limitations
            </h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                This platform acts only as a marketplace connecting buyers and sellers.
              </li>
              <li>
                We are not responsible for disputes, negotiations, or transactions between users.
              </li>
              <li>
                Use of the platform is at your own risk.
              </li>
            </ul>
          </div>
  
          {/* Section 6 */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              6. Content Moderation
            </h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                Listings containing false, offensive, or inappropriate content will be removed.
              </li>
              <li>
                Accounts violating platform policies may be suspended or terminated.
              </li>
              <li>
                We reserve the right to modify or update these terms at any time.
              </li>
            </ul>
          </div>
  
          {/* Footer Note */}
          <div className="pt-6 border-t">
            <p className="text-sm text-gray-500 text-center">
              By using this platform, you agree to these terms and conditions.
              For any legal concerns, please consult a licensed Canadian real estate professional.
            </p>
          </div>
  
        </div>
      </div>
    );
  }
  