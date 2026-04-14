function BandIntro() {
  return (
    <section className="band-intro section" id="intro">
    <div className="section-heading">
  <span className="section-tag">Band</span>
  <h2 className="section-title">About Oasis</h2>
</div>

      <div className="intro-layout">
        <div className="intro-text">
          <p>
            <strong>Oasis</strong> are an English rock band formed in Manchester
            in 1991. The group initially consisted of Liam Gallagher, Paul
            “Bonehead” Arthurs, Paul “Guigsy” McGuigan and Tony McCarroll.
          </p>

          <p>
            Noel Gallagher joined shortly afterwards and became the primary
            songwriter, helping define the band’s sound, attitude and identity
            throughout their most iconic years.
          </p>

          <p>
            They are widely regarded as one of the most important British rock
            bands of the 1990s and one of the defining acts of the Britpop era.
          </p>
        </div>

        <div className="intro-image-wrap">
          <img
            src="https://www.insidehook.com/wp-content/uploads/2016/09/Oasis_1200-e1473459910418-1.jpg?fit=1200%2C675"
            alt="Oasis band"
            className="intro-image"
          />
        </div>
      </div>
    </section>
  );
}

export default BandIntro;