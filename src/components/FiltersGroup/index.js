import {BsSearch} from 'react-icons/bs'
import ProfileDetails from '../ProfileDetails'

import './index.css'

const locationsList = [
  {label: 'Hyderabad', locationId: 'Hyderabad'},
  {label: 'Bangalore', locationId: 'Bangalore'},
  {label: 'Chennai', locationId: 'Chennai'},
  {label: 'Delhi', locationId: 'Delhi'},
  {label: 'Mumbai', locationId: 'Mumbai'},
]

const FiltersGroup = props => {
  const {
    employmentTypesList,
    salaryRangesList,
    changeEmployeeList,
    changeSalary,
    changeLocation,
    changeSearchInput,
    searchInput,
    getJobs,
  } = props

  const onEnterSearchInput = event => {
    if (event.key === 'Enter') {
      getJobs()
    }
  }

  const renderSearchInput = () => (
    <div className="search-input-container">
      <input
        type="search"
        className="search-input"
        placeholder="Search"
        value={searchInput}
        onChange={changeSearchInput}
        onKeyDown={onEnterSearchInput}
      />
      <button
        type="button"
        data-testid="searchButton"
        className="search-button-container"
        onClick={getJobs}
      >
        <BsSearch className="search-icon" />
      </button>
    </div>
  )

  const renderEmploymentTypeFilters = () => (
    <div className="employment-type-container">
      <h1 className="employment-type-heading">Type of Employment</h1>
      <ul className="employee-type-list-container">
        {employmentTypesList.map(each => (
          <li key={each.employmentTypeId} className="employee-item">
            <input
              type="checkbox"
              id={each.employmentTypeId}
              value={each.employmentTypeId}
              onChange={() => changeEmployeeList(each.employmentTypeId)}
              className="check-input"
            />
            <label htmlFor={each.employmentTypeId} className="check-label">
              {each.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )

  const renderSalaryFilters = () => (
    <div className="salary-range-container">
      <h1 className="salary-range-heading">Salary Range</h1>
      <ul className="salary-range-list-container">
        {salaryRangesList.map(each => (
          <li
            key={each.salaryRangeId}
            className="salary-item"
            onClick={() => changeSalary(each.salaryRangeId)}
          >
            <input
              type="radio"
              id={each.salaryRangeId}
              name="salary"
              className="check-input"
            />
            <label htmlFor={each.salaryRangeId} className="check-label">
              {each.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )

  const renderLocationFilters = () => (
    <div className="location-filter-container">
      <h1 className="filter-heading">Location</h1>
      <ul className="location-list">
        {locationsList.map(each => (
          <li key={each.locationId} className="location-item">
            <input
              type="checkbox"
              id={each.locationId}
              value={each.locationId}
              onChange={() => changeLocation(each.locationId)}
              className="check-input"
            />
            <label htmlFor={each.locationId} className="check-label">
              {each.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <div className="filters-group-container">
      <ProfileDetails />
      {renderSearchInput()}
      <hr className="horizontal-line" />
      {renderEmploymentTypeFilters()}
      <hr className="horizontal-line" />
      {renderSalaryFilters()}
      <hr className="horizontal-line" />
      {renderLocationFilters()}
    </div>
  )
}

export default FiltersGroup
