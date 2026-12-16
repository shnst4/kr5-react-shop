import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="content-section not-found">
      <p className="not-found-code">404</p>
      <h1>Такой страницы нет</h1>
      <p>Кажется, этот напиток затерялся по дороге.</p>
      <Link className="button button-primary" to="/">На главную</Link>
    </section>
  )
}

export default NotFoundPage
