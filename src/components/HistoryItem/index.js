import './index.css'

const HistoryItem = props => {
  const {item, deleteHistory} = props
  const {id, timeAccessed, logoUrl, title, domainUrl} = item

  const onDelete = () => {
    deleteHistory(id)
  }

  return (
    <li className="list-item">
      <p className="time">{timeAccessed}</p>
      <img className="app-logo" src={logoUrl} alt="domain logo" />
      <p className="time">{title}</p>
      <p className="link">{domainUrl}</p>
      <button
        data-testid="delete"
        className="del-button"
        onClick={onDelete}
        type="button"
      >
        <img
          className="del-icon"
          src="https://assets.ccbp.in/frontend/react-js/delete-img.png"
          alt="delete"
        />
      </button>
    </li>
  )
}

export default HistoryItem
