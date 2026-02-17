import React from "react";
import "../Components/Style/navbar.css";
import "../Components/Style/slideAnimation.css";
import "../Components/Style/footer.css";
import "../Components/Style/scroll.css";
function Moive() {
  return (
    <div>
      {/* navbar */}
      <header>
        <a href="/" className="logo">
          <p>📻</p>
          {/* <svg width="50" height="50" viewBox="0 0 24 24">
            <path fill="#f66" d="M23 4.826H1v14.348h22z" />
          </svg> */}
          <p
            style={{
              color: "white",
              fontSize: "20px",
              fontFamily: "Times New Roman",
            }}
          >
            Pink-Movie
          </p>
        </a>

        <nav
          style={{
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
          }}
        >
          <ul>
            <li className="home">
              <a href="/">Home</a>
            </li>

            <li>
              <a href="#">Menu</a>
              <ul id="dropdown">
                <li>
                  <a href="#anime">Anime</a>
                </li>
                <li>
                  <a href="#adventure">Adventure</a>
                </li>
                <li>
                  <a href="#drama">Drama</a>
                </li>
                <li>
                  <a href="#horror">Horror</a>
                </li>
                <li>
                  <a href="#romantic">Romantic</a>
                </li>
              </ul>
            </li>

            <li>
              <a href="/faq">FAQ</a>
            </li>

            <li className="search">
              <button
                style={{
                  width: "70px",
                  height: "30px",
                  fontFamily: "Times New Roman",
                  fontSize: "20px",
                  color: "white",
                  backgroundColor: "black",
                }}
              >
                Search
              </button>
            </li>

            <li>
              <a href="/signin">👤</a>
            </li>
          </ul>
        </nav>
      </header>

      {/* slide */}
      <main>
        <section style={{height:"550px"}}>
          <div className="slide slide1">
            <img
              src="https://dramaslot.com/wp-content/uploads/2023/08/When-I-Fly-Towards-You.webp"
              alt=""
            />
          </div>
          <div className="slide slide2">
            <img
              src="https://cinema.usc.edu/userfiles/E8832F9A4CADF25710BBCB89FA03462505637A6Dimages/Halloween_Listicle.png"
              alt=""
            />
          </div>
          <div className="slide slide3">
            <img
              src="https://middleclass.sg/wp-content/uploads/2022/03/Rom-Com-Kdrama-FB-Cover-1024x538.jpg"
              alt=""
            />
          </div>
          <div className="slide slide4">
            <img
              src="https://cdn.prod.website-files.com/619cb1d12095e3f3cdddaeb2/673c961ab7c2babe9cb3dfaf_Adventure%20animated%20movies-min.png"
              alt=""
            />
          </div>
          <div className="slide slide5">
            <img
              src="https://static1.colliderimages.com/wordpress/wp-content/uploads/2021/06/best-korean-dramas.jpg"
              alt=""
            />
          </div>
        </section>
      </main>

      {/* Scroll movie */}
      {/* drama movie */}
      <section id="drama">
        <a href="/detailcard" className="class-link">
          <h1 style={{ marginTop:"210px", paddingLeft:"15px"}}>Adventure Movie</h1>

          <div className="scroll-movie">
            <div className="card">
              <img src="https://static0.srcdn.com/wordpress/wp-content/uploads/2024/10/demon-slayer-roar-of-victory-poster.jpg?w=1200&h=675&fit=crop" alt="movie" />
              <div className="ep">Ep: 02</div>
              <div className="text">Demon Slayer</div>
            </div>

            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep:</div>
              <div className="text"></div>
            </div>

            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep:</div>
              <div className="text"></div>
            </div>

            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep:</div>
              <div className="text"></div>
            </div>

            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep:</div>
              <div className="text"></div>
            </div>

            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep:</div>
              <div className="text"></div>
            </div>
          </div>
        </a>
      </section>

      {/* romantic movie */}
      <section id="romantic">
        <a href="/detailcard" className="class-link">
          <h1>Adventure Movie</h1>

          <div className="scroll-movie">
            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep: 02</div>
              <div className="text"></div>
            </div>

            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep:</div>
              <div className="text"></div>
            </div>

            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep:</div>
              <div className="text"></div>
            </div>

            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep:</div>
              <div className="text"></div>
            </div>

            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep:</div>
              <div className="text"></div>
            </div>

            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep:</div>
              <div className="text"></div>
            </div>
          </div>
        </a>
      </section>

      {/* anime */}
      <section id="anime">
        <a href="/detailcard" className="class-link">
          <h1>Adventure Movie</h1>

          <div className="scroll-movie">
            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep: 02</div>
              <div className="text"></div>
            </div>

            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep:</div>
              <div className="text"></div>
            </div>

            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep:</div>
              <div className="text"></div>
            </div>

            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep:</div>
              <div className="text"></div>
            </div>

            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep:</div>
              <div className="text"></div>
            </div>

            <div className="card">
              <img src="" alt="movie" />
              <div className="ep">Ep:</div>
              <div className="text"></div>
            </div>
          </div>
        </a>
      </section>
      

      {/* footer */}
      <footer>
        <div className="footer-container">
          <div className="footer-logo">
            <h2>Pink-Movie.com</h2>
            <p>Your ultimate movie guide</p>
          </div>

          <div className="footer-links">
            <div className="links-section">
              <h3>Explore</h3>
              <ul>
                <li>
                  <a href="#home">Home</a>
                </li>
                <li>
                  <a href="#anime">Anime</a>
                </li>
                <li>
                  <a href="#drama">Drama</a>
                </li>
                <li>
                  <a href="#horror">Horror</a>
                </li>
                <li>
                  <a href="#romantic">Romantic</a>
                </li>
              </ul>
            </div>

            <div className="links-section">
              <h3>Follow Us</h3>
              <ul className="social-links">
                <li>
                  <a href="#">Facebook</a>
                </li>
                <li>
                  <a href="#">Instagram</a>
                </li>
                <li>
                  <a href="#">Twitter</a>
                </li>
                <li>
                  <a href="#">YouTube</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Pink-Movie.com. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Moive;
