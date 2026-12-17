import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import BathroomCleaning from "../images/BathroomCleaning.png";
import Blankets from "../images/Blankets.webp";
import Pillows from "../images/Pillows.webp";
import RoomCleaning from "../images/RoomCleaning.png";
import TapLeakage from "../images/TapLeakage.png";
import Toiletries from "../images/Toiletries.webp";
import Towels from "../images/Towels.webp";
// import Drainage from "../images/Drainage.png";
import PowerOutages from "../images/PowerOutages.png";
// import FaultySwitches from "../images/FaultySwitches.png";
// import FaultyAppliance from "../images/FaultyAppliance.png";
import HotWater from "../images/HotWater.png";
import LocateMe from "../images/LocateMe.png";
import { GuestServicesAPI, HotelAPI } from "../api/MyRequest";
import { applyHotelMeta } from "../utils/pageMeta";
import {
  BuffetIcon,
  ConfirmIcon,
  ContactitSupport,
  EmergencyIcon,
  LuggageAssistance,
  MedicalAssistance,
  WifiIcon,
} from "../utils/icon";

const DataContext = createContext({});

// gusetName
// guestNumber
// roomsData

export const DataProvider = ({ children }) => {
  const [auth, setAuth] = useState(true);
  const [hotelDetails, setHotelDetails] = useState(null);
  const [clientWebsiteData, setClientsWebsiteData] = useState({});
  const [coreIds, setCoreIds] = useState({
    hotelId: localStorage.getItem("hid"),
    hotelNdId: localStorage.getItem("hotelid"),
  });

  // the hotel's name, photo, logo and phone, from gian-new (was nexon)
  const getClientEngineData = async () => {
    const ndid = localStorage.getItem("hotelid");
    const hid = localStorage.getItem("hid");
    if (!ndid || !hid || ndid === "null" || hid === "null") return;
    setLoading(true);
    try {
      const { hotel, hotelDetails: details, websiteData } = await HotelAPI(ndid, hid);
      applyHotelMeta(hotel);
      setHotelDetails(details);
      setClientsWebsiteData(websiteData);
    } catch (error) {
      console.log("Error: " + error.message);
    }
    setLoading(false);
  };


  // const getId = async () => {
  //   try {
  //     console.log("fhgjkm")
  //     const result = await axios.get("/setId");
  //     const resp = await result

  //     if (resp.Status) {
  //       localStorage.setItem("hotelid", resp.ndid);
  //       localStorage.setItem("hid", resp.hId);
  //     }
  //     const websiteData = await getClientWebsiteData();
  //     setClientsWebsiteData(websiteData)

  //   } catch { }
  // }

  useEffect(() => {
    setHotelDetails("None");

    //Comment these lines if runnning with backend
    // era camps
    // console.log(window.location.href)
    // localStorage.setItem("hotelid", "757874a0-0058-4629-96e8-569b041445ff");
    // localStorage.setItem("hid", "20272036");
    getClientEngineData();

    // till here

    //Comment these lines if runnning with frontend
    // getId();
    //till here
  }, []);

  const [reservationId, setReservationId] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [error, setError] = useState("");
  const [bookingData, setBookingData] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [showPopupSuppert, setShowPopupSuppert] = useState(false);

  const [services, selectServices] = useState(null);
  const [emergencyServices, selectEmergencyServices] = useState(null);
  const [requestPopupData, selectRequestPopupData] = useState(null);

  // Every service the site can offer; `key` is the hotel's switch for it (dashboard → Guest
  // services, gian-new /public/grm/services). Only the ones the hotel offers are shown.
  const [allAmenities, setAmenities] = useState([
    {
      key: "wifi",
      icon: <WifiIcon />,
      title: "Wifi assistance",
      popupTitle: "Contact it Support",
      description: "Please ask the front desk for the Wi-Fi details.",
    },
    {
      key: "emergency",
      icon: <EmergencyIcon />,
      title: "Emergency",
      popupTitle: "Location shared successfully",
      subtitle: "Don’t worry. We are here for you.",
      description:
        "Share your location with us, and our team will call you for immediate assistance",
      src: LocateMe,
    },
    {
      key: "luggage",
      icon: <LuggageAssistance />,
      title: "Luggage assistance",
    },
    {
      key: "medical",
      icon: <MedicalAssistance />,
      title: "Medical assistance",
    },
  ]);
  const [allHousekeeping, setHouseKeepingAssistance] = useState([
    {
      title: "Housekeeping Assistance",
      subtitle: "Amenities",
      items: [
        {
          key: "pillows",
          src: Pillows,
          title: "Pillows",
        },
        {
          key: "blankets",
          src: Blankets,
          title: "Blankets",
        },
        {
          key: "towels",
          src: Towels,
          title: "Towels",
        },
        {
          key: "toiletries",
          src: Toiletries,
          title: "Toiletries",
        },
      ],
    },
    {
      title: "Housekeeping Assistance",
      subtitle: "Rooms & Bathrooms",
      items: [
        {
          key: "room_cleaning",
          src: RoomCleaning,
          title: "Room Cleaning",
        },
        {
          key: "bathroom_cleaning",
          src: BathroomCleaning,
          title: "Bathroom Cleaning",
        },
      ],
    },
    {
      title: "Maintenance",
      subtitle: "",
      items: [
        {
          key: "plumbing",
          src: TapLeakage,
          title: "Plumbing",
        },
        // {
        //   src: Drainage,
        //   title: "Drainage",
        // },
        {
          key: "electricity",
          src: PowerOutages,
          title: "Electricity",
        },
        {
          key: "hot_water",
          src: HotWater,
          title: "Hot Water",
        },
        // {
        //   src: FaultySwitches,
        //   title: "Faulty Switches",
        // },
        // {
        //   src: FaultyAppliance,
        //   title: "Faulty Appliance",
        // },
      ],
    },
    // {
    //   title: "Maintenance",
    //   subtitle: "Electricity",
    //   items: [
    //     {
    //       src: PowerOutages,
    //       title: "Power Outages",
    //     },
    //     {
    //       src: FaultySwitches,
    //       title: "Faulty Switches",
    //     },
    //     {
    //       src: FaultyAppliance,
    //       title: "Faulty Appliance",
    //     },
    //   ],
    // },
    // {
    //   title: "Luxury Tents",
    //   subtitle: "",
    //   items: [
    //     {
    //       src: InRoomDining,
    //       title: "In-Room Dining",
    //       option: [
    //         {
    //           title: "soup",
    //           food: ["Roasted Tomato & Basil", "Hot & Sour Veg"],
    //         },
    //         {
    //           title: "munches",
    //           food: [
    //             "Peri Peri Fries",
    //             "Veg. Coleslaw Sandwich",
    //             "Cajun Potato Wedges",
    //             "Dal Tadka",
    //             "Paneer Lababdaar",
    //             "Steamed Rice",
    //             "Peas Pulao",
    //             "Tandoori Roti",
    //           ],
    //         },
    //       ],
    //     },

    //     {
    //       src: Buffet,
    //       title: "Buffet",
    //     },
    //   ],
    // },
  ]);

  const [modalData, setModalData] = useState([
    {
      title: "Contact it Support",
      description:
        "We are sorry for inconvenience, we might try to resolve it as soon as possible.",
      icon: <ContactitSupport />,
    },
    {
      title: "Request raised",
      description:
        "We are glad to assist you, please wait for sometime to sever your request.",
      icon: <ConfirmIcon />,
    },
    {
      title: "Location shared successfully",
      description:
        "Your location has been shared. Our team will contact you shortly",
      icon: <ConfirmIcon />,
    },
    {
      title: "Call Receptionist",
      description: "Reserve me spot for me for buffet",
      icon: <BuffetIcon />,
    },
    {
      title: "Luggage assistance",
      description: "Help me to pickup my Luggage",
      icon: <BuffetIcon />,
    },
    {
      title: "Medical assistance",
      description: "I need a instant medical assistance",
      icon: <BuffetIcon />,
    },
    {
      title: "Are you sure!",
      description: "Once you check out you will never be able to Check in",
      icon: <BuffetIcon />,
    },
    {
      title: "Order Placed Successfully",
      description:
        "We have received your order, will shortly get in touch with you.",
      icon: <ConfirmIcon />,
    },
  ]);

  // what this hotel offers its guests: { services: [keys], wifi: { name, password } | null };
  // null until loaded (or when it can't be), and then everything is shown as before
  const [offered, setOffered] = useState(null);
  const loadGuestServices = useCallback(async () => {
    try {
      setOffered(await GuestServicesAPI());
    } catch {
      // keep showing every service
    }
  }, []);

  const amenities = useMemo(() => {
    if (!offered) return allAmenities;
    return allAmenities
      .filter((a) => !a.key || offered.services.includes(a.key))
      .map((a) => {
        if (a.key !== "wifi" || !offered.wifi) return a;
        const { name, password } = offered.wifi;
        return {
          ...a,
          description: password
            ? `Connect to the Wi-Fi “${name}” and enter the password “${password}”.`
            : `Connect to the Wi-Fi “${name}”. No password is needed.`,
        };
      });
  }, [allAmenities, offered]);

  const HousekeepingAssistance = useMemo(() => {
    if (!offered) return allHousekeeping;
    return allHousekeeping
      .map((group) => ({ ...group, items: group.items.filter((i) => !i.key || offered.services.includes(i.key)) }))
      .filter((group) => group.items.length > 0);
  }, [allHousekeeping, offered]);

  const [counter, setCounter] = useState([]);
  const [myRequestedItem, setMyRequestedItem] = useState([]);
  const [requestPopup, setRequestPopup] = useState(false);
  const [specialRequest, setSpecialRequest] = useState("");

  const [prepareRequestBody, setPreparedRequestBody] = useState({});

  const [location, setLocation] = useState();
  const [loading, setLoading] = useState(false);

  const [roomData, setRoomData] = useState();

  return (
    <DataContext.Provider
      value={{
        specialRequest,
        setSpecialRequest,
        getClientEngineData,
        loading,
        setLoading,
        coreIds,
        setCoreIds,
        clientWebsiteData,
        setClientsWebsiteData,
        hotelDetails,
        setHotelDetails,
        auth,
        setAuth,
        reservationId,
        setReservationId,
        error,
        setError,
        bookingData,
        setBookingData,
        roomNumber,
        setRoomNumber,
        showCart,
        setShowCart,
        HousekeepingAssistance,
        setHouseKeepingAssistance,
        loadGuestServices,
        services,
        selectServices,
        counter,
        setCounter,
        myRequestedItem,
        setMyRequestedItem,
        prepareRequestBody,
        setPreparedRequestBody,
        requestPopup,
        setRequestPopup,
        amenities,
        setAmenities,
        emergencyServices,
        selectEmergencyServices,
        modalData,
        setModalData,
        requestPopupData,
        selectRequestPopupData,
        showPopupSuppert,
        location,
        setLocation,
        setShowPopupSuppert,
        roomData,
        setRoomData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export default DataContext;
