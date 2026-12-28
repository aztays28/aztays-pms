import { useState } from "react";
import { useNavigate } from "react-router-dom";


const properties = [
  "Beach Villa",
  "City Studio",
  "Mountain Loft"
];


const platforms = [
  "Airbnb",
  "Gathern",
  "Booking.com",
  "Direct"
];



export default function CreateBooking() {


  const navigate = useNavigate();

  const [booking, setBooking] = useState({
    property: "",
    platform: "",
    confirmationCode: "",
    guestName: "",
    checkIn: "",
    checkOut: "",
    nights: 0,
    price: "",
    nightRate: 0,
    bookingAmount: "",
    discounts: "",
    afterDiscount: 0,
    otaCommission: "",
    azShare: "",
    hostShare: 0
  });


  const handleChange = (e: any) => {

    const { name, value } = e.target;


    setBooking({

      ...booking,

      [name]: value

    });


  };

  const handlePriceChange = (e: any) => {

    const { name, value } = e.target;

    const updated = {
      ...booking,
      [name]: value
    };

    const bookingAmount = parseFloat(updated.bookingAmount) || 0;
    const discounts = parseFloat(updated.discounts) || 0;
    const otaCommission = parseFloat(updated.otaCommission) || 0;
    const nights = updated.nights || 0;

    const afterDiscount = bookingAmount - discounts;
    const hostShare = afterDiscount - otaCommission;
    const nightRate = nights > 0 ? bookingAmount / nights : 0;

    setBooking({
      ...updated,
      afterDiscount,
      hostShare,
      nightRate
    });

  };



  const calculateNights = (checkIn: string, checkOut: string) => {


    if (!checkIn || !checkOut)
      return 0;


    const start = new Date(checkIn);
    const end = new Date(checkOut);


    const diff = end.getTime() - start.getTime();


    return Math.ceil(diff / (1000 * 3600 * 24));


  };




  const handleDateChange = (e: any) => {

    const { name, value } = e.target;

    const updated = {
      ...booking,
      [name]: value
    };

    const nights = calculateNights(updated.checkIn, updated.checkOut);
    const bookingAmount = parseFloat(updated.bookingAmount) || 0;
    const nightRate = nights > 0 ? bookingAmount / nights : 0;

    setBooking({
      ...updated,
      nights,
      nightRate
    });

  };



  const saveBooking = () => {


    console.log(booking);


    // API yaha lagegi


  };



  return (

    <div>

      <h1>Create Booking</h1>

      <div className="booking-top-actions">

        <button className="cancel-btn">
          Cancel
        </button>


        <button className="save-btn">
          Save Booking
        </button>

      </div>


      <div className="booking-wrapper">


        {/* LEFT BOOKING DETAILS */}

        <div className="panel booking-card">


          <h2>Booking Details</h2>

          <label>Property</label>
          <select
            value={booking.property}
            name="property"
            onChange={handleChange}
          >

            <option value="">
              Select Property
            </option>

            {
              properties.map((item) => (
                <option key={item}>
                  {item}
                </option>
              ))
            }

          </select>


          <label>Platform</label>
          <select
            value={booking.platform}
            name="platform"
            onChange={handleChange}
          >

            <option value="">
              Select Platform
            </option>


            {
              platforms.map((item) => (
                <option key={item}>
                  {item}
                </option>
              ))
            }


          </select>


          <label>Guest Name</label>
          <input

            name="guestName"

            value={booking.guestName}

            placeholder="Guest Name"

            onChange={handleChange}

          />

          <label>Confirmation Code</label>
          <input

            name="confirmationCode"

            value={booking.confirmationCode}

            placeholder="Confirmation Code"

            onChange={handleChange}

          />


          <label>Check In</label>
          <input

            type="date"

            name="checkIn"

            value={booking.checkIn}

            onChange={handleDateChange}

          />


          <label>Check Out</label>
          <input

            type="date"

            name="checkOut"

            value={booking.checkOut}

            onChange={handleDateChange}

          />


          <label>Nights</label>
          <input

            value={booking.nights}

            readOnly

          />


        </div>





        {/* RIGHT PRICE BREAKDOWN */}

        <div className="panel booking-card">

          <h2>Price Breakdown</h2>

          <label>Night Rate</label>
          <input
            value={booking.nightRate}
            readOnly
          />

          <label>Booking Amount</label>
          <input
            name="bookingAmount"
            value={booking.bookingAmount}
            placeholder="Booking Amount"
            onChange={handlePriceChange}
          />

          <label>Discounts</label>
          <input
            name="discounts"
            value={booking.discounts}
            placeholder="Discounts"
            onChange={handlePriceChange}
          />

          <label>After Discount</label>
          <input
            value={booking.afterDiscount}
            readOnly
          />

          <label>OTA Commission</label>
          <input
            name="otaCommission"
            value={booking.otaCommission}
            placeholder="OTA Commission"
            onChange={handlePriceChange}
          />

          <label>AZ Share</label>
          <input
            name="azShare"
            value={booking.azShare}
            placeholder="AZ Share"
            onChange={handleChange}
          />

          <label>Host Share</label>
          <input
            value={booking.hostShare}
            readOnly
          />

        </div>

      </div>


    </div>
  );

}