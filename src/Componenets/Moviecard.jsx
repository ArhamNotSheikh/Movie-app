import '../css/Moviecard.css'
import { useMovieContext } from '../context/MovieContest';

function Moviecard({movie}) {
   const{ addToFav, removeFromFav, isfav } = useMovieContext();

   const favorite = isfav(movie.id);

    function Favs(){
        if(favorite){
            removeFromFav(movie.id);
        } else {
            addToFav(movie);
        }
    }
    return(
        <div className="movie-card">
            <div className="poster">
                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                <div className="overlay">
                    <button className={favorite ? "active" : ""} onClick={Favs}>
                        🤍
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date}</p>
            </div>
        </div>
    )
}

export default Moviecard;