import replymail from '../assets/replymail.jpeg';

function Achievements() {

  return (

    <section id="achievements">

      <div className="section-container">

        <h2>Achievements</h2>

        <div className="achievement-card">

          <img
            src={replymail}
            alt="Reply Mail"
          />

          <h3>
            Hall of Fame Recognition
          </h3>

          <p>
            Received Hall of Fame recognition for identifying
            a business logic vulnerability in a production application.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Achievements;