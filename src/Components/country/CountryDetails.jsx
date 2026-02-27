import Table from 'react-bootstrap/Table';
import './CountryDetails.css'
import { useEffect, useState } from 'react';


function CountryDetails() {

  const [myCountryName, setMyCountryName] = useState()
  const [name, setName] = useState('')
  const [capital, setCapital] = useState('')
  const [continent, setcontinent] = useState('')
  const [startOfWeek, setStartOfWeek] = useState('')
  const [flags, setFlags] = useState('')
  const [countryCode, setCountryCode] = useState('')
  const [border, setBorder] = useState('')
  const [countryData, setCountryData] = useState(null)

  const getDetails = async () => {
    try {

      const response = await fetch(`https://restcountries.com/v3.1/name/${myCountryName}`)
      const data = await response.json()
      console.log(data[0])

      setCountryData(data[0])
      setName(countryData.name.official)
      setcontinent(countryData.continents[0])
      setCapital(countryData.capital[0])
      setFlags(countryData.flags.svg)
      setCountryCode(countryData.cioc)
      setStartOfWeek(countryData.startOfWeek)
      console.log(countryData.borders[0])
      setBorder(countryData.borders[0])


    } catch (error) {
      console.log(error)
    }
  }


  useEffect(() => {
    getDetails()
  }, [])

  const getCounrtyName = (e) => {
    setMyCountryName(e.target.value)
  }

  const submitForm = (event) => {
    event.preventDefault()
    getDetails()
  }

  return (
    <div className='w-fit h-[100vh] flex justify-center items-center flex-col gap-5'>
      <div className='bg-gray-200 w-[350px] h-[250px] flex justify-center items-center rounded-2xl'>
        <img className='w-[300px] h-[150px] rounded-2xl' src={flags} alt='تصویر پرچم' />
      </div>
      <div className='flex flex-col w-[750px] h-[200px] bg-blue-300 rounded justify-center items-center'>
        <div>
          <form className='flex gap-4 my-6' onSubmit={submitForm}>
            <input type='text' placeholder='enter your country name' className='p-2 bg-white border-none rounded-2xl' value={myCountryName} onChange={getCounrtyName} />
            <button type='submit' className='bg-black text-white p-2 border-none rounded-2xl cursor-pointer'>Search</button>
          </form>
        </div>


        <div>
          <table>
            <thead>
              <th>Continent</th>
              <th>Full Name</th>
              <th>Capital</th>
              <th>Code</th>
              <th>StartOfWeek</th>
              <th>Borders</th>
            </thead>
            <tbody>
              <td>{continent}</td>
              <td>{name}</td>
              <td>{capital}</td>
              <td>{countryCode}</td>
              <td>{startOfWeek}</td>
              <td>{border}</td>
            </tbody>
          </table>
        </div>
      </div>
      <p>*اطلاعات کشور ایران موجود نیست *</p>
    </div>
  )
}
export default CountryDetails;