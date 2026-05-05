function MovieCard(props) {
    return (
    <article className="card">
        <img src={props.image} alt={props.title} />

        <div className="content">
        <h2>{props.title}</h2>

        <p>Year: {props.year}</p>

        <p>⭐ {props.rating}</p>

        <p>{props.genre}</p>

        <p>{props.description}</p>

        <button>Watch Now</button>
        </div>
    </article>
    )
}

export default MovieCard
