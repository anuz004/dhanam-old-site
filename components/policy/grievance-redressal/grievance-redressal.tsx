export default function GrievanceRedressal() {
  return (
    <div className="space-y-8 font-sans">
      <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <h1 className="text-2xl font-bold text-[#0A1C36] flex items-center">
            <div className="w-8 h-8 bg-gradient-to-br from-[#D85622] to-[#E9AD2C] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            Mechanism to Handle Customer Grievances/Complaints
          </h1>
        </div>
        
        <div className="text-[#0A1C36]/80 space-y-8">
          <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
            <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
              <span className="bg-[#D85622] text-white rounded-full w-10 h-10 flex items-center justify-center text-sm font-bold mr-3">1st</span>
              First Level
            </h2>
            <p className="text-base text-[#0A1C36]/70 leading-relaxed mb-4">
              At the first level, if a customer has a complaint, the customer can contact the Branch Manager who disburses the loan. The Branch Manager's phone number and address are notified to the members during GRT. Also, there is a customer grievance register maintained at Branch offices in which the customer can write their complaints by themselves or take support of branch staff. The Branch Manager also updates the complaints received through phone in the register. All the complaints received at the Branch level will be passed to the Grievance Redressal Officer (GRO) every month, even the problem resolved by the Branch Manager.
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-sm font-semibold text-green-800">Redressal Time: 3 - 7 days</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
            <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
              <span className="bg-[#D85622] text-white rounded-full w-10 h-10 flex items-center justify-center text-sm font-bold mr-3">2nd</span>
              Second Level
            </h2>
            <p className="text-base text-[#0A1C36]/70 leading-relaxed mb-4">
              At the second level, if the customer is not satisfied with the response by the Branch manager, the customer can contact the Regional Manager at the Regional Office. The phone number and the address of the regional office are notified to the members during GRT and displayed in the concerned branches.
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-sm font-semibold text-green-800">Redressal Time: 3 - 7 days</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
            <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
              <span className="bg-[#D85622] text-white rounded-full w-10 h-10 flex items-center justify-center text-sm font-bold mr-3">3rd</span>
              Third Level
            </h2>
            <p className="text-base text-[#0A1C36]/70 leading-relaxed mb-4">
              At the third level, the customer can contact the company's Grievance Redressal Officer. The Grievance Redressal Officer (GRO) will respond within 15 days of receiving the complaint.
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
              <p className="text-sm font-semibold text-green-800">Redressal Time: 3 - 7 days</p>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-[#0A1C36] mb-3">Customer Grievance Redressal Officer</h3>
              <div className="space-y-2 text-sm text-[#0A1C36]/70">
                <p><strong>Name:</strong> A GOPINATH</p>
                <p><strong>E-Mail ID:</strong> contact@dhanam.finance</p>
                <p><strong>Contact No:</strong> +91 73050 22272</p>
                <p><strong>Address:</strong> No.22/2, 2nd Street, Nehru Nagar, Behind CMS School, Ganapathy, Coimbatore-641006.</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
            <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
              <span className="bg-[#D85622] text-white rounded-full w-10 h-10 flex items-center justify-center text-sm font-bold mr-3">4th</span>
              Fourth Level
            </h2>
            <p className="text-base text-[#0A1C36]/70 leading-relaxed mb-4">
              The customer has the option to approach the Reserve Bank of India. Customers may approach the Grievance cell of the Reserve Bank of India (RBI) if:
            </p>
            <ul className="space-y-2 text-base text-[#0A1C36]/70 mb-4">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                The company wholly or partially rejects the complaint or;
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                They are not satisfied with the response received from the company or;
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-[#D85622] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                They have not received a response within One month from the date of representation received by the company.
              </li>
            </ul>
            <p className="text-base text-[#0A1C36]/70 leading-relaxed mb-4">
              Further, Mr A Gopinath is appointed as the Principal Nodal Officer of the company to represent the company before the Ombudsman and the Appellate Authority under the scheme.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="font-semibold text-[#0A1C36] mb-3 flex items-center">
                <svg className="w-5 h-5 text-red-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6" />
                </svg>
                Communication Address of RBI
              </h3>
              <div className="space-y-2 text-sm text-[#0A1C36]/70">
                <p>The officer In-charge</p>
                <p>Consumer Education and Protection Cell</p>
                <p>Reserve Bank of India,</p>
                <p>Fort Glacis, No.16, Rajaji Salai,</p>
                <p>Chennai - 600 001</p>
                <p><strong>Ph No:</strong> 044-25361910</p>
                <p><strong>Email:</strong> crpc@rbi.org.in</p>
              </div>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <h3 className="font-semibold text-[#0A1C36] mb-3 flex items-center">
                <svg className="w-5 h-5 text-purple-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6" />
                </svg>
                Communication Address of SRO
              </h3>
              <div className="space-y-2 text-sm text-[#0A1C36]/70">
                <p><strong>Karthick Ramdas</strong></p>
                <p>Vice President</p>
                <p>South Zone Co-ordinator</p>
                <p>A1226, 1st Floor</p>
                <p>Safdarjung Enclave,</p>
                <p>New Delhi - 110029</p>
                <p><strong>Email:</strong> karthick@sa-dhan.org</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#D85622] to-[#E9AD2C] p-6 rounded-xl text-white text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Customer Support</h3>
            <p className="text-base mb-4">
              The customer at his liberty can contact the number below during office hours (10 am to 7 pm) for any of their inquiries, grievances, and complaints.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="bg-white/20 px-4 py-2 rounded-lg">
                <span className="font-bold text-lg">+91 73050 22272</span>
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-lg">
                <span className="font-bold text-lg">+91 73050 22272</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}