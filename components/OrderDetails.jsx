import { ordersData } from "@/app/orders/page";


export default function OrderDetails() {
  return (
    <div className="container p-2 mx-auto sm:p-4 bg-gray-300 dark:text-gray-800">
      <h2 className="mb-4 text-2xl font-semibold leading-tight">Details</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-200">
            <tr className="text-left">
              <th className="p-3">Product</th>
              <th className="p-3">Client</th>
              <th className="p-3">Ordered Date</th>
              <th className="p-3">Weight</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {ordersData.map((order) => (
              <tr
                key={order.id}
                className="border-b border-opacity-20 dark:border-gray-400 dark:bg-gray-50"
              >
                <td className="p-3">{order.productName}</td>
                <td className="p-3">{order.customerName}</td>
                <td className="p-3">{order.orderedDate}</td>
                <td className="p-3">{order.weight}</td>
                <td className="p-3">{order.amount}</td>
                <td className="p-3">
                  <span
                    className={`px-3 py-1 font-semibold rounded-md ${
                      order.status === "delivered"
                        ? "bg-green-800 text-white"
                        : "bg-violet-600 text-white"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
