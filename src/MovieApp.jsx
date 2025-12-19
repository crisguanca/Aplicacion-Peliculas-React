import './movieApp.css'
import { useState } from 'react';

export const MovieApp = () => {

    const [search, setSearch] = useState('');
    const [movieList, setMovieList] = useState(null);

    const URL = 'https://api.themoviedb.org/3/search/movie?query='
    const API_KEY = 'YOUR_API_Key_Here'  // reemplaza con tu propia API Key


    const handleInputChange = ({ target }) => {
        setSearch(target.value);

    }

    const handleSubmit = (e) => {
        e.preventDefault();
        fetchMovies();
    }

    const fetchMovies = async () => {
        try {
            const response = await fetch(`${URL}${search}&api_key=${API_KEY}&language=es-ES`);
            const data = await response.json();
            setMovieList(data.results);
        } catch (error) {
            console.error('Error fetching movies:', error);
        }
    }

    return (
        <div className='container'>
            <h1>Buscador de Películas</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type='text'
                    placeholder='Buscar pelicula'
                    onChange={handleInputChange}
                />
                <button>Buscar</button>
            </form>

            {movieList &&
                <div className='movie-list'>

                    {movieList.map(movie => (
                        <div key={movie.id} className='movie-card'>
                            <img src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} alt={movie.title}></img>
                            <h2>{movie.title}</h2>
                            <p>{movie.overview}</p>

                        </div>
                    ))}

                </div>}
        </div>
    )
}
