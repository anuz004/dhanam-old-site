export default function CustomerEducation() {
  return (
    <div className="space-y-8 font-sans">
      <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <h1 className="text-2xl font-bold text-[#0A1C36] flex items-center">
            <div className="w-8 h-8 bg-gradient-to-br from-[#D85622] to-[#E9AD2C] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            Customer Education Literature on the Classification of Assets on Account of Default
          </h1>
        </div>
        
        <div className="text-[#0A1C36]/80 space-y-8">
          <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
            <p className="text-base text-[#0A1C36]/70 leading-relaxed mb-6">
              Following, Para 14.4.6 of RBI Master Direction has reference numbers RBI/DoR/2023-24/106 DoR.FIN.REC. No.45/03.10.119/2023-24 dated 19-10-2023, on Reserve Bank of India (Non-Banking Financial Company - Scale Based Regulation) Directions, 2023, the repayment and the classification of the loan account in the event of default in payment of overdue, some of the important terms and conditions in this regard are explained as follows:
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
              <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
                <span className="bg-[#D85622] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
                POS (Principal Outstanding)
              </h2>
              <p className="text-base text-[#0A1C36]/70 leading-relaxed">
                The outstanding principal balance of a loan/credit facility is simply the total amount of principal outstanding in the particular loan which doesn't include the accrued interest, default interest, other charges etc.
              </p>
            </div>

            <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
              <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
                <span className="bg-[#D85622] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
                Overdue
              </h2>
              <p className="text-base text-[#0A1C36]/70 leading-relaxed">
                Any amount due to the lender under any credit facility is 'overdue' if it is not paid on the due date agreed by the lender with the borrower. Suppose there is any overdue in an account. In that case, the default/non-repayment is reported to credit bureau companies like CIBIL, etc., and the customer's CIBIL report will reflect defaults and their classification status.
              </p>
            </div>

            <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
              <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
                <span className="bg-[#D85622] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
                DPD (Days past due)
              </h2>
              <p className="text-base text-[#0A1C36]/70 leading-relaxed">
                It indicates whether you have been consistent in your repayments and, if you have missed any, how many instalments you have missed and by how many days. Concerning a particular loan, the number of days till day for which any principal/ interest/ EMI or any of its instalments for that loan are overdue and not paid as per the day-end process.
              </p>
            </div>

            <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
              <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
                <span className="bg-[#D85622] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">4</span>
                SMA (Special Mention Account)
              </h2>
              <p className="text-base text-[#0A1C36]/70 leading-relaxed mb-4">
                The Borrower Loan accounts shall be downgraded to the SMA classification defined below upon the Borrowers' failure to pay any EMI by the due date, outstanding Dues, or any other amount wholly or partly overdue.
              </p>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
                  <thead>
                    <tr className="bg-[#D85622] text-white">
                      <th className="border border-gray-300 px-4 py-3 text-left font-semibold">SMA Sub-categories</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Basis for classification - Principal or interest payment or any another amount wholly or partly overdue</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 font-semibold text-[#D85622]">SMA-0</td>
                      <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70">Up to 30 days</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 font-semibold text-[#D85622]">SMA-1</td>
                      <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70">More than 30 days and up to 60 days</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 font-semibold text-[#D85622]">SMA-2</td>
                      <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70">More than 60 days and up to 90 days</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
              <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
                <span className="bg-[#D85622] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">5</span>
                NPA (Non-Performing Asset)
              </h2>
              <div className="space-y-4">
                <p className="text-base text-[#0A1C36]/70 leading-relaxed">
                  A Loan account is classified as NPA upon failure of the Borrower to pay any EMI for a period of more than 90 days. Once the borrower is classified as NPA, the loan accounts shall remain classified as NPA until the entire arrears of interest and principal are paid in full by the Borrower.
                </p>
                <p className="text-base text-[#0A1C36]/70 leading-relaxed">
                  The reporting to Credit Information Companies (Credit Bureaus) and Regulatory bodies would be as per this norm.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-[#0A1C36] mb-3 flex items-center">
              <svg className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Illustration
            </h3>
            <p className="text-base text-[#0A1C36]/70 leading-relaxed">
              If the due date of a loan account is March 31, 2024, and full dues are received after the lending institution runs the day-end process for this date, the date of overdue shall be March 31, 2024. If it continues to remain overdue, then this account shall get tagged as SMA-1 upon running the day-end process on April 30, 2024, i.e., upon completion of 30 days of being continuously overdue. Accordingly, the date of SMA-1 classification for that account shall be April 30, 2024.
            </p>
            <p className="text-base text-[#0A1C36]/70 leading-relaxed mt-4">
              Similarly, if the account continues to remain overdue, it shall get tagged as SMA-2 upon running the day-end process on May 30, 2024, and if it continues to remain overdue further, it shall get classified as NPA upon running the day-end process as per extant asset classification norms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}