import { Link } from "react-router-dom";

function NotFoundPage() {
    return (
        <main className="not-found-page">
            <h1>404</h1>
            <p>Страница не найдена</p>
            <Link to="/" className="back-link">
            ← Вернуться в каталог
            </Link>
        </main>
    );
}

export default NotFoundPage;