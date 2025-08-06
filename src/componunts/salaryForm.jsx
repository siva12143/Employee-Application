export default function SalaryForm() {

    const handleClick = (e) =>{
        const getItems = JSON.parse(localStorage.getItem('employee'));
        getItems.forEach(element => {
            console.log(element.empID);
            console.log(element.Name);
            console.log(element.Email);
            console.log(element.Phone);
        });
        e.preventDefault();
        
    } 

    return (
        <div classNameName="salaryForm">

            <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg mt-10">
                <h2 className="text-2xl font-semibold mb-6 text-gray-800">Salary Details Form</h2>
            <button onClick={handleClick}>Click</button>

                <form className="space-y-6">
                    {/* <!-- Employee ID --> */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Employee ID</label>
                        <input type="text" name="employee_id" className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-green-500 focus:border-green-500" placeholder="EMP1234" required />
                    </div>

                    {/* <!-- Basic Pay --> */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Basic Pay</label>
                        <input type="number" name="basic_pay" className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-green-500 focus:border-green-500" placeholder="e.g. 25000" required/>
                    </div>

                    {/* <!-- HRA --> */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">HRA</label>
                        <input type="number" name="hra" className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-green-500 focus:border-green-500" placeholder="e.g. 10000"/>
                    </div>

                    {/* <!-- Other Allowances --> */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Other Allowances</label>
                        <input type="number" name="allowances" className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-green-500 focus:border-green-500" placeholder="e.g. 5000"/>
                    </div>

                    {/* <!-- Deductions --> */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Deductions</label>
                        <input type="number" name="deductions" className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-green-500 focus:border-green-500" placeholder="e.g. 2000"/>
                    </div>

                    {/* <!-- Net Salary --> */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Net Salary</label>
                        <input type="number" name="net_salary" className="mt-1 block w-full rounded-md border border-gray-300 p-2 bg-gray-100 cursor-not-allowed" placeholder="Auto calculated" disabled/>
                    </div>

                    {/* <!-- Submit Button --> */}
                    <div className="pt-4">
                        <button type="submit" className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition duration-200">
                            Save Salary Details
                        </button>
                    </div>
                </form>
            </div>

        </div>
    )
}