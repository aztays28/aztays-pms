import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddProperty() {

  const navigate = useNavigate();
  const [property, setProperty] = useState({

    propertyId: "",
    status: "",
    unitType: "",
    unitNumber: "",
    floor: "",
    wifi: "",
    city: "",
    district: "",
    azShare: "",
    bankDetails: "",
    iban: "",
    swiftCode: "",
    hostName: "",
    hostContact: "",
    idNumber: "",
    dob: "",
    email: "",
    location: "",
    imagesDrive: "",
    license: ""

  });



  const handleChange = (e: any) => {

    setProperty({

      ...property,

      [e.target.name]: e.target.value

    })

  }




  const handleSave = () => {

    console.log(property);

    // API yaha lagegi

  }




  return (

    <div>


      <h1>
        Add New Property
      </h1>




      <div className="panel property-form">

        <h2>
          Property Details
        </h2>


        <input
          name="propertyId"
          placeholder="Property ID"
          onChange={handleChange}
        />

        <input
          name="unitType"
          placeholder="Unit Type"
          onChange={handleChange}
        />


        <input
          name="unitNumber"
          placeholder="Unit Number"
          onChange={handleChange}
        />


        <input
          name="floor"
          placeholder="Floor"
          onChange={handleChange}
        />


        <input
          name="wifi"
          placeholder="Wi-Fi Details"
          onChange={handleChange}
        />





        <h2>
          Location Details
        </h2>


        <input name="city" placeholder="City" onChange={handleChange} />


        <input name="district" placeholder="District" onChange={handleChange} />


        <input name="location" placeholder="Location" onChange={handleChange} />

        <div className="status-field">

          <h2>Status</h2>

          <div className="custom-select">

            <select
              name="status"
              value={property.status}
              onChange={handleChange}
            >

              <option value="" disabled>
                Select Status
              </option>

              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
              </option>

            </select>

          </div>

        </div>

        <h2>
          Financial Details
        </h2>

        <input name="azShare" placeholder="AZ Stays Share %" onChange={handleChange} />

        <input name="swiftCode" placeholder="Swift Code" onChange={handleChange} />

        <h2>
          Host Details
        </h2>

        <input name="hostName" placeholder="Host Name" onChange={handleChange} />

        <input name="hostContact" placeholder="Contact Number of Host" onChange={handleChange} />

        <input name="idNumber" placeholder="ID Number" onChange={handleChange} />

        <input

          type="date"

          name="dob"

          placeholder="DOB"

          onChange={handleChange}

        />


        <input name="email" placeholder="Email" onChange={handleChange} />





        <h2>
          Documents & Images
        </h2>



        <input

          name="imagesDrive"

          placeholder="Images Drive Link"

          onChange={handleChange}

        />



        <input

          name="license"

          placeholder="Attached License"

          onChange={handleChange}

        />



        <div className="form-buttons">

          <button className="save-btn" type="button" onClick={() => navigate("/properties")}>
            Save Property
            
          </button>


          <button
            type="button"
            className="cancel-btn"
            onClick={() => navigate("/properties")}
          >
            Cancel
          </button>

        </div>



      </div>


    </div>


  )

}