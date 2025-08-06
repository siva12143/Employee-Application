import { useState } from "react"

export default function EmployeeForm() {

    const [empDetail, setEmpDetail] = useState({
        empID : "",
        Name : "",
        Email : "",
        Phone : ""
    });
    
    const handleClick = (e) =>{
        console.log(empDetail);
        const getLocal = JSON.parse(localStorage.getItem("employee") || []);
        const setLocal = [...getLocal, empDetail];
        localStorage.setItem("employee",JSON.stringify(setLocal))
        e.preventDefault();
    }
    const handleChange = (e) => {
        setEmpDetail({...empDetail, [e.target.name]:e.target.value})
    }

    return (
        <div>
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
                <h2 className="text-2xl font-semibold mb-6 text-gray-800">Employee Details Form</h2>

                <form className="space-y-6">
                    {/* <!-- EmpID --> */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700" htmlFor="employeeID">Employee ID</label>
                        <input type="text" name="empID" id="employeeID" className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500" value={empDetail.target} onChange={handleChange} placeholder="John Doe" required />
                    </div>
                    {/* <!-- Name --> */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700" htmlFor="fullName">Full Name</label>
                        <input type="text" name="Name" id="fullName" className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500" value={empDetail.target} onChange={handleChange} placeholder="John Doe" required />
                    </div>

                    {/* <!-- Email --> */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700" htmlFor="email">Email Address</label>
                        <input type="email" name="Email" id="email" className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500" value={empDetail.target} onChange={handleChange} placeholder="john@example.com" required />
                    </div>

                    {/* <!-- Phone --> */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700" htmlFor="phone">Phone Number</label>
                        <input type="tel" name="Phone" id="phone" className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500" value={empDetail.target} onChange={handleChange} placeholder="+91 9876543210" />
                    </div>

                    {/* <!-- Department --> */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Department</label>
                        <select name="department" className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500">
                            <option>Human Resources</option>
                            <option>Finance</option>
                            <option>Development</option>
                            <option>Marketing</option>
                            <option>Operations</option>
                        </select>
                    </div>

                    {/* <!-- Designation --> */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Designation</label>
                        <input type="text" name="designation" className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Software Engineer" />
                    </div>

                    {/* <!-- Date of Joining --> */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Date of Joining</label>
                        <input type="date" name="doj" className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500" />
                    </div>

                    {/* <!-- Submit Button --> */}
                    <div className="pt-4">
                        <button type="submit" onClick={handleClick} className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-200">
                            Submit
                        </button>
                    </div>
                </form>
            </div>

        </div>
    )
}