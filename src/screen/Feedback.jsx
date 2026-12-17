import { useContext, useState } from 'react';
import { IoMdClose } from "react-icons/io";
import {
    MdOutlineSentimentDissatisfied,
    MdOutlineSentimentNeutral,
    MdOutlineSentimentSatisfied,
    MdOutlineSentimentVeryDissatisfied,
    MdOutlineSentimentVerySatisfied
} from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import { forgetGuest } from '../api/client';
import { FeedbackAPI } from '../api/MyRequest';
import Loader from '../components/Loader';
import DataContext from '../context/DataContext';

const RATING_WORDS = ["", "Terrible", "Bad", "Okay", "Great", "Awesome"];

// Remembers the hotel for "Book again", then forgets the guest.
const finish = (navigate) => {
    const ndid = localStorage.getItem('hotelid')
    const hid = localStorage.getItem('hid')
    if (ndid && hid && ndid !== 'null' && hid !== 'null') localStorage.setItem('lastHotel', JSON.stringify({ ndid, hid }))
    forgetGuest()
    localStorage.removeItem('hid')
    localStorage.removeItem('hotelid')
    localStorage.setItem('hasDoneFeedback', "true");
    navigate('/thanks')
}

// The end of the stay: the guest is signed out at the hotel's check-out time (or when they tap
// Check out) and asked to rate the stay. The review goes to the hotel's dashboard.
const Feedback = () => {

    const navigate = useNavigate()
    const { hotelDetails } = useContext(DataContext)

    const [feedback, setFeedback] = useState('')
    const [suggestion, setSuggestions] = useState('')
    const [selectedRating, setSelectedRating] = useState(0);
    const [load, setLoad] = useState(false)
    const [error, setError] = useState('')
    const stayEnded = localStorage.getItem('grmStayEnded') === 'true'

    // Catch Rating value
    const handleRatingClick = (rate) => {
        setSelectedRating(rate)
        setError('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!selectedRating) {
            setError('Please choose how your stay was.')
            return
        }
        setLoad(true)
        try {
            await FeedbackAPI({ rating: selectedRating, comment: feedback.trim(), suggestion: suggestion.trim() })
            finish(navigate)
        } catch (err) {
            // the pass is gone (too late to review): nothing more to do here
            if (err.code === 'GUEST_SIGNED_OUT' || err.code === 'NO_BOOKING') return finish(navigate)
            setError(err.message || 'Could not send your feedback. Please try again.')
        } finally {
            setLoad(false)
        }
    }

    const handleCloseFeedback = () => finish(navigate)

    return (
        <div className="">
            {hotelDetails?.HotelName &&
                <div className="flex w-full  flex-col gap-8 p-6 rounded-tr-3xl rounded-tl-3xl relative bg-white z-10 ">

                    <div className="flex flex-col gap-2">
                        <div className='flex justify-end hover:text-[#FF432A] text-[#5F5F5F]'>
                            <IoMdClose size={28} onClick={handleCloseFeedback} />
                        </div>
                        <h1 className="text-2xl font-semibold text-[#121212]">
                            Thanks for staying with us
                        </h1>
                        <p className="text-base text-[#5F5F5F]">
                            {stayEnded
                                ? 'Your stay has ended, so you have been signed out. How was it?'
                                : 'Before you go, tell us how your stay was.'}
                        </p>
                    </div>
                    <form className="flex flex-col w-full h-full " onSubmit={handleSubmit}>
                        <div className="flex flex-col gap-4 w-full h-full mb-8">

                            <div className="flex flex-col gap-1">
                                <label htmlFor="feedback" className="text-black text-base">
                                    Your feedback for {hotelDetails?.HotelName.split(' ')[0]}
                                </label>
                                <textarea
                                    type="text"
                                    placeholder="Any feedback"
                                    id="feedback"
                                    rows={4}
                                    value={feedback}
                                    onChange={(e) => setFeedback(e.target.value)}
                                    className="border-b resize-none focus:outline-none outline-none border-[#FF432A] py-2"
                                />
                            </div>
                            <div className='flex flex-col gap-1'>
                                <label htmlFor="rating" className="text-black text-base">
                                    How was your stay?
                                </label>
                                <div className="border py-10 rounded-md text-gray-300 flex justify-center">
                                    <MdOutlineSentimentVeryDissatisfied
                                        className={`cursor-pointer ${selectedRating >= 1 ? "text-red-500" : "hover:text-red-500"
                                            }`}
                                        size={30}
                                        onClick={() => handleRatingClick(1)}
                                    />
                                    <MdOutlineSentimentDissatisfied
                                        className={`cursor-pointer ${selectedRating >= 2 ? "text-orange-500" : "hover:text-orange-500"
                                            }`}
                                        size={30}
                                        onClick={() => handleRatingClick(2)}
                                    />
                                    <MdOutlineSentimentNeutral
                                        className={`cursor-pointer ${selectedRating >= 3 ? "text-yellow-500" : "hover:text-yellow-500"
                                            }`}
                                        size={30}
                                        onClick={() => handleRatingClick(3)}
                                    />
                                    <MdOutlineSentimentSatisfied
                                        className={`cursor-pointer ${selectedRating >= 4 ? "text-green-500" : "hover:text-green-500"
                                            }`}
                                        size={30}
                                        onClick={() => handleRatingClick(4)}
                                    />
                                    <MdOutlineSentimentVerySatisfied
                                        className={`cursor-pointer ${selectedRating >= 5 ? "text-blue-500" : "hover:text-blue-500"
                                            }`}
                                        size={30}
                                        onClick={() => handleRatingClick(5)}
                                    />
                                </div>
                                <p className="text-sm text-[#5F5F5F] text-center min-h-5">{RATING_WORDS[selectedRating]}</p>
                                {error && <p className="text-sm text-[#FF432A]">{error}</p>}
                            </div>
                            <div className="flex flex-col gap-1">
                                <label htmlFor="suggestion" className="text-black text-base">
                                    Anything we could do better on this app? (optional)
                                </label>
                                <textarea
                                    type="text"
                                    placeholder="Any suggestion"
                                    id="suggestion"
                                    rows={4}
                                    value={suggestion}
                                    onChange={(e) => setSuggestions(e.target.value)}
                                    className="border-b resize-none focus:outline-none outline-none border-[#FF432A] py-2"
                                />
                            </div>

                        </div>
                        <button
                            type="submit"
                            disabled={load}
                            className="bg-[#FF432A] text-[1rem] flex justify-center items-center text-white py-2 px-4 uppercase active:scale-95 tracking-wider rounded-full"
                        >
                            {load ? <p className="py-1"><Loader /></p> : "Submit"}
                        </button>
                    </form>
                </div>
            }

        </div>
    )
}

export default Feedback