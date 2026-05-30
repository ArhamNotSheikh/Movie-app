import { createContext,useState,useContext,useEffect, use } from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider=({children})=>{
    const [fav,setfav] = useState([]);

    useEffect(()=>{
        const storedFav=localStorage.getItem("fav");
        if(storedFav){
            setfav(JSON.parse(storedFav));
        }
    },[]);

    useEffect(()=>{
        localStorage.setItem("fav",JSON.stringify(fav));
    },[fav]);

    const addToFav=(movie)=>{
        if(!fav.some((favMovie)=>favMovie.id===movie.id)){
            setfav([...fav,movie]);
        }
    };

    const removeFromFav=(movieId)=>{
        setfav(fav.filter((movie)=>movie.id!==movieId));
    }

    const isfav=(movieId)=>{
        return fav.some((movie)=>movie.id===movieId);
    }

    return <MovieContext.Provider value={{ fav, addToFav, removeFromFav, isfav }}>
        {children}
        </MovieContext.Provider>
}