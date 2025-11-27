import React from "react";

const images = [
  "pic15.png",
  "pic16.png",
  "pic17.png",
  "pic18.png",
  "pic19.png",
  "pic20.png",
  "pic21.png",
  "pic22.png",
  "pic23.png",
  "pic24.png",
  "pic25.png",
  "pic26.png",
  "pic27.png",
];
const names = [
  "Rayane Idja",
  "Lina Hamadache",
  "Yanis Aitouali",
  "Boutemine Djawad",
  "Riache Samy",
  "Zerroug Abdellah",
  "Kara Nabil",
  "Medjber Abderrahim",
  "Drid Aymen",
  "Benstaali Aniss",
  "Harti Dhiaa Eddine",
  "Boumissa Mohamed Chakib",
  "Kouchkar Maria",
];

const Authors = () => {
  return (
    <div className="authors-mentors">
      <h2>Authors</h2>
    <div className="authors-container">
      {images.map((img, index) => (
        <div key={index}>
          <img
            src={`/${img}`}  
            alt={`author-${index}`}
            className="author-img"
          />
          <p>{names[index]}</p>
        </div>
      ))}
    </div>
    </div>
  );
};

export default Authors;

