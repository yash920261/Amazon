import Header from "../../components/Header"
import './404.css'
function InvalidPage() {
  return (
    <>
      <Header/>
      <div className="invalid-main">
        <h1>404</h1>
        <h3>Page Not Found</h3>
      </div>
    </>
  )
}

export default InvalidPage
