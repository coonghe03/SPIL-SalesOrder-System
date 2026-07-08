import { useNavigate } from "react-router-dom";


const SalesOrder = () => {


    const navigate = useNavigate();



    return (

        <div className="min-h-screen bg-gray-100 p-8">


            <div className="bg-white rounded-lg shadow p-6">


                <div className="flex justify-between items-center">


                    <h1 className="text-2xl font-semibold text-gray-700">

                        Sales Order

                    </h1>


                    <button

                        onClick={() => navigate("/")}

                        className="
                        border
                        border-gray-400
                        px-5
                        py-2
                        rounded-md
                        "

                    >

                        Back

                    </button>


                </div>



                <div className="mt-8 grid grid-cols-2 gap-6">


                    <div>

                        <label className="text-sm text-gray-700">
                            Customer Name
                        </label>


                        <select

                            className="
                            w-full
                            border
                            border-gray-300
                            rounded-md
                            p-2
                            "

                        >

                            <option>
                                Select Customer
                            </option>


                        </select>


                    </div>



                    <div>

                        <label className="text-sm text-gray-700">
                            Order Date
                        </label>


                        <input

                            type="date"

                            className="
                            w-full
                            border
                            border-gray-300
                            rounded-md
                            p-2
                            "

                        />


                    </div>


                </div>



            </div>


        </div>

    );

};


export default SalesOrder;