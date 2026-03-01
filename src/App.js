import "./App.css";

function Profile({ image, size }) {
  return (
    <img
      src={image}
      alt="Foto"
      width={size}
      height={size}
      style={{
        margin: "15px",
        borderRadius: "50%",
        objectFit: "cover",
      }}
    />
  );
}

function TugasRonaldo() {
  return (
    <div
      style={{
        backgroundColor: "#e6e6e6",
        padding: "20px",
        marginTop: "30px",
        borderRadius: "10px",
        width: "320px",
      }}
    >
      <h3>Daftar Tugas Ronaldo</h3>

      <img
        src="https://upload.wikimedia.org/wikipedia/commons/d/d7/Cristiano_Ronaldo_playing_for_Al_Nassr_FC_against_Persepolis%2C_September_2023_%28cropped%29.jpg"
        alt="Ronaldo"
        width="100"
        height="100"
        style={{
          marginBottom: "10px",
          borderRadius: "10px",
        }}
      />

      <ul style={{ textAlign: "left" }}>
        <li>Piala Dunia 2026</li>
        <li>1000 Gol</li>
        <li>Juara League Arab Saudi</li>
      </ul>
    </div>
  );
}

function App() {
  return (
    <div
      style={{
        backgroundColor: "#d3d3d3",
        padding: "30px",
        textAlign: "center",
        minHeight: "100vh",
      }}
    >
      <h2>Mega Bintang Sepakbola</h2>

      {/* 3 GAMBAR BESAR */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Profile
          image="https://upload.wikimedia.org/wikipedia/commons/d/d7/Cristiano_Ronaldo_playing_for_Al_Nassr_FC_against_Persepolis%2C_September_2023_%28cropped%29.jpg"
          size="120"
        />
        <Profile
          image="https://upload.wikimedia.org/wikipedia/commons/d/d7/Cristiano_Ronaldo_playing_for_Al_Nassr_FC_against_Persepolis%2C_September_2023_%28cropped%29.jpg"
          size="120"
        />
        <Profile
          image="https://upload.wikimedia.org/wikipedia/commons/d/d7/Cristiano_Ronaldo_playing_for_Al_Nassr_FC_against_Persepolis%2C_September_2023_%28cropped%29.jpg"
          size="120"
        />
      </div>

      {/* CARD TUGAS */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <TugasRonaldo />
      </div>

      {/* 3 GAMBAR KECIL DI BAWAH CARD */}
      <div
        style={{ display: "flex", justifyContent: "center", marginTop: "30px" }}
      >
        <Profile
          image="https://upload.wikimedia.org/wikipedia/commons/d/d7/Cristiano_Ronaldo_playing_for_Al_Nassr_FC_against_Persepolis%2C_September_2023_%28cropped%29.jpg"
          size="80"
        />
        <Profile
          image="https://upload.wikimedia.org/wikipedia/commons/d/d7/Cristiano_Ronaldo_playing_for_Al_Nassr_FC_against_Persepolis%2C_September_2023_%28cropped%29.jpg"
          size="70"
        />
        <Profile
          image="https://upload.wikimedia.org/wikipedia/commons/d/d7/Cristiano_Ronaldo_playing_for_Al_Nassr_FC_against_Persepolis%2C_September_2023_%28cropped%29.jpg"
          size="55"
        />
      </div>
    </div>
  );
}

export default App;
