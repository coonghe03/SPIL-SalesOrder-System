import { useNavigate } from "react-router-dom";


const Home = () => {

    const navigate = useNavigate();


    return (

        <div className="min-h-screen bg-gray-100 p-8">


            <div className="bg-white rounded-lg shadow p-6">


                <div className="flex justify-between items-center">


                    <h1 className="text-2xl font-semibold text-gray-700">
                        Sales Orders
                    </h1>


                    <button

                        onClick={() => navigate("/sales-order")}

                        className="
                        bg-blue-700 
                        text-white 
                        px-5 
                        py-2 
                        rounded-md
                        hover:bg-blue-800
                        "

                    >

                        Add New

                    </button>


                </div>



                <div className="mt-8">


                    <table className="w-full border">


                        <thead>

                            <tr className="bg-gray-200">

                                <th className="p-3 text-left">
                                    Order No
                                </th>

                                <th className="p-3 text-left">
                                    Customer
                                </th>


                                <th className="p-3 text-left">
                                    Date
                                </th>


                                <th className="p-3 text-left">
                                    Amount
                                </th>


                            </tr>

                        </thead>



                        <tbody>

                            <tr>

                                <td className="p-3">
                                    No Orders
                                </td>

                                <td></td>

                                <td></td>

                                <td></td>

                            </tr>


                        </tbody>


                    </table>


                </div>



            </div>


        </div>

    );

};


export default Home;