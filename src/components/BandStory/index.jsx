function BandStory() {
  return (
    <section className="band-story section" id="story">
      <div className="section-heading">
        <span className="section-tag">Story</span>
        <h2 className="section-title">The Story</h2>
      </div>

      <div className="story-layout">
        <div className="story-images">
          <img
            src="https://oasisinet.com/wp-content/uploads/2022/07/earlyDays_22-october-1991-Uptown-Photo.jpg"
            alt="Oasis early days"
            className="story-image story-image-top"
          />
          <img
            src="https://oasisinet.com/wp-content/uploads/2022/05/suscribe-bg-2.jpeg"
            alt="Oasis band members"
            className="story-image story-image-bottom"
          />
        </div>

        <div className="story-text">
          <p>
            Oasis emerged from Manchester at a moment when British guitar music
            was ready for a new sense of confidence and scale. Their songs
            combined everyday emotion with stadium-sized ambition.
          </p>

          <p>
            From small venues to major festival stages, the band quickly became
            associated with attitude, cultural visibility, and a recognisable
            sound shaped by melody, repetition, and emotional directness.
          </p>

          <p>
            Their rise was not only musical. It also shaped fashion, image,
            language, and the visual memory of 1990s British rock culture.
          </p>

          <blockquote className="story-quote">
            Oasis turned confidence, melody, and conflict into a cultural
            identity.
          </blockquote>
        </div>
      </div>
    </section>
  );
}

export default BandStory;