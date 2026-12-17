import { useContext, useEffect, useState } from 'react';
import { MyRequestAPI } from '../../api/MyRequest';
import DataContext from '../../context/DataContext';

const MyRequestCard = () => {

    const {
        myRequestedItem,
        setMyRequestedItem,
    } = useContext(DataContext);

    // const [loading, setLoading] = useState(false);


    useEffect(() => {
        const getMyAllRequest = async () => {
            const response = await MyRequestAPI();
            if (response) {
                setMyRequestedItem(response)
            }
        }
        getMyAllRequest()
    }, [])


    // const getRequestedItemName = () => {
    //     const itemNameSet = new Set();

    //     data.
    // }
    const countRequestedItems = (data, itemName) => {
        return data?.reduce((count, request) => {
            if (request.requestedItems) {
                const itemCount = request.requestedItems
                    .filter(item => item.item === itemName)  // Match item name
                    .reduce((sum, item) => sum + item.quantity, 0);  // Sum up the quantities
                return count + itemCount;  // Add to the total count
            }
            return count;
        }, 0);
    }


    // const totalCount = countRequestedItems(myRequestedItem?.data, "Toiletries");

    const requests = myRequestedItem?.data || [];
    const statusColour = { Pending: 'text-[#F3A407]', 'In Progress': 'text-blue-600', Completed: 'text-green-600', Cancelled: 'text-[#FF432A]' };

    return (
        <div className='min-h-[100px] border rounded-md '>
            {requests.length > 0 ?
                <ul className='divide-y'>
                    {requests.map((request) => (
                        <li key={request.requestId} className='px-4 py-3 text-[0.8rem] flex justify-between gap-3'>
                            <div>
                                <p className='font-medium'>
                                    {(request.requestedItems || []).map((i) => `${i.item} × ${i.quantity}`).join(', ') || request.specialRequest}
                                </p>
                                {request.requestedItems?.length > 0 && request.specialRequest && <p className='text-secondary'>{request.specialRequest}</p>}
                                <p className='text-secondary'>{new Date(request.createdAt).toLocaleString()}</p>
                            </div>
                            <span className={`font-medium whitespace-nowrap ${statusColour[request.status] || ''}`}>{request.status}</span>
                        </li>
                    ))}
                </ul> :
                <p className='min-h-[100px] text-[0.78rem] px-5 text-center text-secondary flex justify-center items-center'>{myRequestedItem?.message === "Request not found" ? "You have not made any request yet- Please make a request" : (myRequestedItem?.message || "Loading...")}</p>
            }
        </div>
    )
}

export default MyRequestCard