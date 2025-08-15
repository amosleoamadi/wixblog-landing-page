import './SubHeader.css'

const SubHeader = () => {
  return (
    <div className='subheader_container'>
      <article className='subheader_wrapper'>
        <div className='subheader_logo'>
          <h3>Wix Blog</h3>
        </div>
        <div className='subheader_left'>
          <div className='subheader_search'>
            <input/>
            🔍
          </div>
          <div className="header_line"></div>
          <ul>
            <li>Build Your Website</li>
            <li>Grow Your Business</li>
          </ul>
          <button>Create your website</button>
        </div>
      </article>
    </div>
  )
}

export default SubHeader