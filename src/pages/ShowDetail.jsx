import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getShowById, getShowCast, getShowEpisodes, getShowSeasons } from "../services/api";
import "../css/ShowDetail.css";

function ShowDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(null);
  const [cast, setCast] = useState([]);
  const [episodes, setEpisodes] = useState([]);
  const [seasons, setSeasons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadShow = async () => {
      try {
        setLoading(true);
        const [showData, castData, episodesData, seasonsData] = await Promise.all([
          getShowById(id),
          getShowCast(id),
          getShowEpisodes(id),
          getShowSeasons(id),
        ]);
        setShow(showData);
        setCast(castData);
        setEpisodes(episodesData);
        setSeasons(seasonsData);
      } catch (err) {
        console.error(err);
        setError("Failed to load show details.");
      } finally {
        setLoading(false);
      }
    };
    loadShow();
  }, [id]);

  if (loading) {
    return <div className="show-detail">Loading show details...</div>;
  }

  if (error) {
    return <div className="show-detail error">{error}</div>;
  }

  if (!show) {
    return <div className="show-detail">Show not found.</div>;
  }

  return (
    <div className="show-detail">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <div className="show-header">
        {show.poster ? (
          <img src={show.poster} alt={show.title} />
        ) : (
          <div className="show-poster-fallback">No image available</div>
        )}
        <div className="show-meta">
          <h1>{show.title}</h1>
          <p>{show.year || "Year not available"}</p>
          <div className="show-summary" dangerouslySetInnerHTML={{ __html: show.summary || "<p>No description available.</p>" }} />
        </div>
      </div>
      <section className="show-section">
        <h2>Cast</h2>
        <div className="show-grid">
          {cast.map((member) => (
            <div className="show-card" key={`${member.person?.id}-${member.character?.id}`}>
              {member.person?.image?.medium || member.person?.image?.original ? (
                <img
                  src={member.person?.image?.medium || member.person?.image?.original}
                  alt={member.person?.name}
                />
              ) : (
                <div className="show-card-fallback">No photo</div>
              )}
              <div>
                <h3>{member.person?.name}</h3>
                <p>{member.character?.name}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="show-section">
        <h2>Seasons</h2>
        <div className="show-grid">
          {seasons.map((season) => (
            <div className="show-card" key={season.id}>
              <div>
                <h3>Season {season.number}</h3>
                <p>Episodes: {season.episodeOrder || "N/A"}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="show-section">
        <h2>Episodes</h2>
        <div className="show-grid">
          {episodes.slice(0, 10).map((episode) => (
            <div className="show-card" key={episode.id}>
              <div>
                <h3>{episode.name}</h3>
                <p>Season {episode.season}, Ep {episode.number}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ShowDetail;
