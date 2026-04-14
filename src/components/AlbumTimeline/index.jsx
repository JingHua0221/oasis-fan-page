function AlbumTimeline() {
  const albums = [
    {
      year: '1994',
      title: 'Definitely Maybe',
      cover:
        'https://oasisinet.com/wp-content/uploads/2022/04/Oasis-Packshot-Definitely-Maybel-499x500-1.jpg',
      link: 'https://oasisinet.com/music/definitely-maybe/',
      tracks: [
        "Rock 'n' Roll Star",
        'Live Forever',
        'Supersonic',
        'Cigarettes & Alcohol',
        'Slide Away',
      ],
    },
    {
      year: '1995',
      title: "(What's the Story) Morning Glory?",
      cover:
        'https://oasisinet.com/wp-content/uploads/2022/05/whats-the-story-morning-glory-disc-1-4de93e4bc1c6f.jpg',
      link: 'https://oasisinet.com/music/whats-the-story-morning-glory/',
      tracks: [
        'Wonderwall',
        "Don't Look Back in Anger",
        'Champagne Supernova',
        'Some Might Say',
        'Roll With It',
      ],
    },
    {
      year: '1997',
      title: 'Be Here Now',
      cover:
        'https://oasisinet.com/wp-content/uploads/2022/04/oasis-be-here-now-cover.jpeg',
      link: 'https://oasisinet.com/music/be-here-now/',
      tracks: [
        "D'You Know What I Mean?",
        'Stand By Me',
        "Don't Go Away",
        'All Around the World',
        'I Hope, I Think, I Know',
      ],
    },
    {
      year: '2000',
      title: 'Standing on the Shoulder of Giants',
      cover: 'https://oasisinet.com/wp-content/uploads/2022/05/1.jpg',
      link: 'https://oasisinet.com/music/standing-on-the-shoulder-of-giants/',
      tracks: [
        'Go Let It Out',
        'Who Feels Love?',
        'Gas Panic!',
        'Sunday Morning Call',
        'Roll It Over',
      ],
    },
    {
      year: '2002',
      title: 'Heathen Chemistry',
      cover: 'https://oasisinet.com/wp-content/uploads/2022/05/1-2.jpg',
      link: 'https://oasisinet.com/music/heathen-chemistry/',
      tracks: [
        'The Hindu Times',
        'Stop Crying Your Heart Out',
        'Little By Little',
        'Songbird',
        'She Is Love',
      ],
    },
    {
      year: '2005',
      title: "Don't Believe the Truth",
      cover:
        'https://oasisinet.com/wp-content/uploads/2022/05/Screen-shot-2014-02-07-at-12.10.05-499x500-1.png',
      link: 'https://oasisinet.com/music/dont-believe-the-truth/',
      tracks: [
        'Lyla',
        'The Importance of Being Idle',
        'Let There Be Love',
        'Mucky Fingers',
        'Turn Up the Sun',
      ],
    },
    {
      year: '2008',
      title: 'Dig Out Your Soul',
      cover: 'https://oasisinet.com/wp-content/uploads/2022/05/1-3.jpg',
      link: 'https://oasisinet.com/music/dig-out-your-soul/',
      tracks: [
        'The Shock of the Lightning',
        'Falling Down',
        "I'm Outta Time",
        'Waiting for the Rapture',
        'Bag It Up',
      ],
    },
  ];

  return (
    <section className="album-section section" id="albums">
      <div className="section-heading">
        <span className="section-tag">Albums</span>
        <h2 className="section-title">Discography</h2>
      </div>

      <div className="timeline-shell">
        <aside className="timeline-side timeline-side-left" aria-hidden="true">
          <span>OASIS</span>
        </aside>

        <div className="timeline">
          {albums.map((album, index) => (
            <article
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              key={album.title}
            >
              <div className="timeline-card">
                <a href={album.link} target="_blank" rel="noreferrer">
                  <img
                    src={album.cover}
                    alt={album.title}
                    className="album-cover"
                  />
                </a>

                <div className="album-copy">
                  <p className="album-year">{album.year}</p>
                  <h3 className="album-title">{album.title}</h3>

                  <ol className="track-list">
                    {album.tracks.map((track) => (
                      <li key={track}>{track}</li>
                    ))}
                  </ol>

                  <p className="more">+ more tracks</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="timeline-side timeline-side-right" aria-hidden="true">
          <span>OASIS</span>
        </aside>
      </div>
    </section>
  );
}

export default AlbumTimeline;