import { useState } from "react";
import { Link } from "react-router-dom";

const propertiesData = [

  {
    id: 1,
    name: "Beach Villa",
    location: "Dubai",
    rooms: 3,
    unitNumber: "A101",
    status: "Active"
  },

  {
    id: 2,
    name: "City Studio",
    location: "Abu Dhabi",
    rooms: 1,
    unitNumber: "B202",
    status: "Active"
  },

  {
    id: 3,
    name: "Mountain Loft",
    location: "Sharjah",
    rooms: 2, 
    unitNumber: "C303",
    status: "Inactive"
  }

];



export default function ManageProperties() {


  const [properties, setProperties] =
    useState(propertiesData);



  const deleteProperty = (id: number) => {


    setProperties(

      properties.filter(
        (property) => property.id !== id
      )

    );

  };



  return (

    <div>


      <div className="properties-header">

        <div>
          <h1>
            Manage Properties
          </h1>

          <p className="panel-subtitle">
            Add and manage your properties
          </p>
        </div>


        <Link to="/add-property"
          className="add-btn"
        >

          <i className="bi bi-plus-lg"></i>

          Add New Property

        </Link>

      </div>

      <div className="panel">


        <table>


          <thead>

            <tr>

              <th>
                Property Id
              </th>

              <th>
                Property Name
              </th>


              <th>
                Location
              </th>


              <th>
                Rooms
              </th>

              <th>
                Unit No
              </th>


              <th>
                Status
              </th>


              <th>
                Actions
              </th>


            </tr>

          </thead>



          <tbody>


            {
              properties.map((property) => (


                <tr key={property.id}>

                  <td>
                    {property.id}
                  </td>
                  <td>
                    {property.name}
                  </td>


                  <td>
                    {property.location}
                  </td>


                  <td>
                    {property.rooms}
                  </td>

                   <td>
                    {property.unitNumber}
                  </td>

                  <td>
                    <span className="status">

                      {property.status}

                    </span>
                  </td>


                  <td>


                    <button className="edit-btn">

                      <i className="bi bi-pencil"></i>

                    </button>



                    <button

                      className="delete-btn"

                      onClick={() => deleteProperty(property.id)}

                    >

                      <i className="bi bi-trash"></i>

                    </button>



                  </td>


                </tr>


              ))

            }


          </tbody>


        </table>


      </div>


    </div>


  )

}