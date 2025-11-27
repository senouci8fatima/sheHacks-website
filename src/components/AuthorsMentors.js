import React from "react";

const images = [
  "pic1.png",
  "pic2.png",
  "pic3.png",
  "pic4.png",
  "pic5.png",
  "pic6.png",
  "pic7.png",
  "pic8.png",
];
const names = [
  "Chattah Salsabila",
  "Noor Benhaddya",
  "Meliouh Mahdi",
  "Djili Samir",
  "Allag Ahmed Yacine",
  "Senouci Fatima Zahra",
  "Hamza Omar",
  "Douibi Taki",
];

const AuthorsMentors = () => {
  return (
    <div className="authors-mentors">
      <h2>Authors & Mentors</h2>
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

export default AuthorsMentors;
