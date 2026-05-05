import './App.css'
import MovieCard from './components/MovieCard.jsx'

const movies = [
  {
    id: 1,
    title: "Interstellar",
    year: "2014",
    rating: "8.7",
    genre: "Sci-Fi",
    description: "A space adventure beyond imagination.",
    image:
      "https://i.pinimg.com/originals/f0/0e/f4/f00ef4ef28062a3ffe32c80cfa039c86.jpg"
  },
  {
    id: 2,
    title: "Inception",
    year: "2010",
    rating: "8.8",
    genre: "Action",
    description: "Dream inside a dream concept movie.",
    rating: "8.8",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.95dAXRBeBs3Oe-J1UCFA2AHaEK?pid=Api&P=0&h=180"
  },
  {
    id: 3,
    title: "Batman",
    year: "2022",
    genre: "Action",
    description: "A dark and thrilling superhero story.",
    rating: "7.9",
    image:
      "https://filmartgallery.com/cdn/shop/files/Batman-Vintage-Movie-Poster-Original_5c756658.jpg?v=1741705460"
  },
]

function App() {
  return (
    <div className='container'>
      <h1>Movie Cards</h1>

      <section className='grid'>
        {movies.map((movie) => {
          return (
            <MovieCard
              key={movie.id}
              title={movie.title}
              year={movie.year}
              rating={movie.rating}
              image={movie.image}
            />
          )
        })}
      </section>
    </div>
  )
}

export default App