export default function LoanPricingPolicy() {
  return (
    <div className="space-y-8 font-sans">
      <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <h1 className="text-2xl font-bold text-[#0A1C36] flex items-center">
            <div className="w-8 h-8 bg-gradient-to-br from-[#D85622] to-[#E9AD2C] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            Loan Pricing Policy FY 2024-25
          </h1>
        </div>
        
        <div className="text-[#0A1C36]/80 space-y-8">
          <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-[#0A1C36] mb-2">DHANAM INVESTMENT AND FINANCE PVT. LTD.</h2>
              <p className="text-sm text-[#0A1C36]/70">Non-Banking Financial Company</p>
              <p className="text-sm text-[#0A1C36]/70">Corporate Office, Chennai</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
            <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
              <span className="bg-[#D85622] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
              Introduction
            </h2>
            <p className="text-base text-[#0A1C36]/70 leading-relaxed">
              Dhanam Investment and Finance Pvt. Ltd. (Dhanam Finance) is an NBFC MFI incorporated in the year of 2016 by its promoters under the Companies Act 2013 and was registered with RBI in the year 2017. The interest rate of the loans charged by the NBFC-MFIs to its microfinance borrowers had been determined and regulated by the RBI based on the cap (i.e. Cost of Fund + 10% margin or Average base rate of top 5 commercial banks * 2.75 times whichever is low). This was de-regulated through the revised regulatory guidelines for the microfinance industry issued by RBI i.e. Circular no RBI/DOR/2021-22/89 DoR. FIN.REC. 95/03.10.038/2021-22 dated 14th March 2022. Under the new guidelines, Dhanam Finance shall put in place a board-approved well-documented interest rate model/approach for arriving at the all-inclusive interest rate.
            </p>
            <p className="text-base text-[#0A1C36]/70 leading-relaxed mt-4">
              Board of Directors has a key role in the interest rate pricing of Dhanam Finance as the pricing policy needs to be approved by them. Regular review and monitoring implementation of pricing guidelines shall be done by RMC (Risk Management Committee) which is a Committee of the board.
            </p>
          </div>

          <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
            <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
              <span className="bg-[#D85622] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
              Policy Coverage
            </h2>
            <p className="text-base text-[#0A1C36]/70 leading-relaxed mb-4">The Policy covers the followings:</p>
            <ul className="space-y-2 text-base text-[#0A1C36]/70">
              <li className="flex items-start">
                <span className="font-semibold mr-2">(a)</span>
                Components of pricing applicable for all loans (Microfinance and Non-Microfinance)
              </li>
              <li className="flex items-start">
                <span className="font-semibold mr-2">(b)</span>
                Spread applicable for microfinance loans
              </li>
              <li className="flex items-start">
                <span className="font-semibold mr-2">(c)</span>
                Ceiling on the interest rate and all other charges applicable to microfinance loans
              </li>
              <li className="flex items-start">
                <span className="font-semibold mr-2">(d)</span>
                Delegation of authority for pricing approval
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
            <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
              <span className="bg-[#D85622] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
              Components of Pricing for All Loans
            </h2>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="text-base font-semibold text-[#0A1C36] text-center">
                <strong>Pricing Formula:</strong> Finance Cost/Cost of Funds + Operational Cost + Risk Premium + Expected Profit Margin
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-[#0A1C36] mb-2">i) Finance Cost/Cost of Fund</h3>
                <p className="text-sm text-[#0A1C36]/70">
                  Dhanam Finance borrows funds through various means encompassing term loans, non-convertible debentures. The Cost of Funds shall denote the Borrowing Cost and will be calculated through XIRR method. Borrowing cost shall include all costs & expenses borne by the Company in relation to borrowing or arrangement of debt, including interest rate, upfront/processing fees, collateral, legal & other charges, stamping and documentation charges, syndication/arranger fees, prepayment of foreclosures incurred to replace high-cost debts, penal charges, taxes.
                </p>
              </div>
              
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-[#0A1C36] mb-2">ii) Operational Expenses</h3>
                <p className="text-sm text-[#0A1C36]/70">
                  It pertains to costs related to the end-to-end loan cycle. Considering the business model with significant human touch points, Dhanam Finance cost of operations is greatly influenced by manpower costs, collections, operations, depreciation on fixed assets, technology cost, management and administration, sales & compliance costs, etc.
                </p>
              </div>
              
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-[#0A1C36] mb-2">iii) Risk Premium</h3>
                <p className="text-sm text-[#0A1C36]/70">
                  It covers all the risks that the company is exposed to, including but not limited to credit risks, operational risks, market risks, and systemic risks. Apart from the client profile, products, economic, political, geographical concentration, and events like natural calamities, climate change, external events, etc. increase the risk exposure of the portfolio.
                </p>
              </div>
              
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-[#0A1C36] mb-2">iv) Expected Profit Margin</h3>
                <p className="text-sm text-[#0A1C36]/70">
                  Dhanam Finance ensures a reasonable profit margin for the organization to achieve steady growth and sustainable ROI for its stakeholders. At the same time, the profit margins should be reasonable so as not to put an excessive burden on customers.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
            <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
              <span className="bg-[#D85622] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">4</span>
              Spread Applicable for Microfinance
            </h2>
            <p className="text-base text-[#0A1C36]/70 leading-relaxed mb-4">
              The range of spread of each component for Microfinance loans is as follows:
            </p>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
                <thead>
                  <tr className="bg-[#D85622] text-white">
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Component</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Range</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Rationale</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-[#D85622]">Cost of Fund</td>
                    <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70">12% to 18%</td>
                    <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70 text-sm">It includes all costs & expenses borne by the Company in relation to borrowing or arrangement of debt, including interest rate, upfront/processing fees, legal & other charges, stamping and documentation charges, syndication/arranger fees, intermediation charges, Prepayment of foreclosures incurred to replace high-cost debts, penal charges, taxes, etc. This is calculated on XIRR method.</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-[#D85622]">Operational Cost</td>
                    <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70">9% to 12%</td>
                    <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70 text-sm">It Includes costs related to the end-to-end loan cycle. Considering the business model with significant human touch points, Dhanam Finance cost of operations is greatly influenced by manpower costs, collections, operations, depreciation on fixed assets, technology cost, management and administration, sales & compliance costs, etc.</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-[#D85622]">Risk Premium</td>
                    <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70">Up to 3%</td>
                    <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70 text-sm">It covers all the risks that the company is exposed to, including but not limited to credit risks, operational risks, market risks, and systemic risks. Apart from the client profile, products, economic, political, geographical concentration, and events like natural calamities, climate change, external events, etc. increase the risk exposure of the portfolio.</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-[#D85622]">Profit Margin</td>
                    <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70">2% to 4%</td>
                    <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70 text-sm">It is based on pre-tax expected ROA and net surplus. Dhanam Finance ensures a reasonable profit margin for the organization to achieve steady growth and sustainable ROI for its stakeholders. At the same time, the profit margins should be reasonable so as not to put an excessive burden on customers.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
            <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
              <span className="bg-[#D85622] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">5</span>
              Ceiling Applicable for Microfinance
            </h2>
            <p className="text-base text-[#0A1C36]/70 leading-relaxed mb-4">
              The ceilings or Cap on interest rates and other charges shall be as follows:
            </p>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
                <thead>
                  <tr className="bg-[#D85622] text-white">
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Item</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Ceiling for Microfinance Loans</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-[#D85622]">Interest Rate</td>
                    <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70 text-sm">Up to 30% (This is the maximum ceiling for Microfinance loans. The rate will be charged keeping in view of various components such as cost of funds, operational cost, risk premium and reasonable profit margins keeping in view of the risk profile of the customer)</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-[#D85622]">Processing Fee (excluding GST)</td>
                    <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70 text-sm">Up to 2% plus GST of gross loan amount. (Processing Fee will be charged on the sanctioned loan amount) The processing fee will not be included in the margin cap or the interest cap.</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-[#D85622]">Insurance Charges</td>
                    <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70 text-sm">As per actuals. Only actual premium of life insurance calculated on the basis of loan amount will be collected from the borrowers (insurance coverage will also include the coverage for spouse) and collected amount will be paid to insurance company/insurance agent by the company.</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-[#D85622]">Prepayment penalty</td>
                    <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70 text-sm">Not applicable</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-[#D85622]">Late payment charges on the overdue amount</td>
                    <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70 text-sm">Up to maximum interest charged on the overdue amount i.e. Interest on delayed payments shall be charged at Rate of Interest (ROI) from the date of EMI due to the date on which EMI is received on overdue amount only.</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-[#D85622]">GST and other statutory duties & fees</td>
                    <td className="border border-gray-300 px-4 py-3 text-[#0A1C36]/70 text-sm">As per actuals</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
              <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
                <span className="bg-[#D85622] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">6</span>
                Pricing Approval
              </h2>
              <p className="text-base text-[#0A1C36]/70 leading-relaxed">
                Interest rates and other charges shall be periodically approved by the RMC within the ceilings set by Board of Directors through this policy. Any deviation to the policy terms shall be approved by the Board of Directors.
              </p>
            </div>

            <div className="bg-gradient-to-r from-[#F8F6F4] to-[#E9AD2C]/10 p-6 rounded-xl border-l-4 border-[#D85622]">
              <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
                <span className="bg-[#D85622] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">8</span>
                Review & Monitoring
              </h2>
              <p className="text-base text-[#0A1C36]/70 leading-relaxed">
                It is important to ensure that the Dhanam Finance undertakes a regular review of its product prices and makes suitable changes. The review shall be done on a quarterly basis or as and when required. Any deviation to the policy terms and defined ceilings beyond the delegation authority of the Risk Management Committee shall be approved by the Board.
              </p>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-[#0A1C36] mb-4 flex items-center">
              <span className="bg-[#D85622] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">7</span>
              Transparency and Disclosure
            </h2>
            <ul className="space-y-3 text-base text-[#0A1C36]/70">
              <li className="flex items-start">
                <span className="font-semibold mr-2">(a)</span>
                Dhanam Finance shall disclose pricing-related information to a prospective borrower in a standardized simplified factsheet/loan card in language understood by the borrower as indicated by RBI.
              </li>
              <li className="flex items-start">
                <span className="font-semibold mr-2">(b)</span>
                Interest rates and other charges/fees charged by Dhanam Finance on microfinance loans shall not be usurious.
              </li>
              <li className="flex items-start">
                <span className="font-semibold mr-2">(c)</span>
                Any fees to be charged to the microfinance borrower by Dhanam Finance shall be explicitly disclosed in the factsheet/loan card. The borrower shall not be charged any amount which is not explicitly mentioned in the standardized and simplified factsheet/loan card.
              </li>
              <li className="flex items-start">
                <span className="font-semibold mr-2">(d)</span>
                There shall be no pre-payment penalty on microfinance loans. Penalty, if any, for delayed payment shall be applied on the overdue amount and not on the entire loan amount.
              </li>
              <li className="flex items-start">
                <span className="font-semibold mr-2">(e)</span>
                Dhanam Finance shall prominently display the minimum, maximum and average interest rates charged on microfinance loans in all its offices and branches and details on its website.
              </li>
              <li className="flex items-start">
                <span className="font-semibold mr-2">(f)</span>
                Any change in the interest rate or any other charge shall be informed to the borrower well in advance and these changes shall be effective only prospectively.
              </li>
              <li className="flex items-start">
                <span className="font-semibold mr-2">(g)</span>
                The load of Risk premium may vary keeping in view of the credit score of the borrower which will be resulted into differentiation in the interest rates to the end borrower.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}