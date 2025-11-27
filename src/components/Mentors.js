import React from "react";

const images = [
  "pic9.png",
  "pic10.png",
  "pic11.png",
  "pic12.png",
  "pic13.png",
  "pic14.png",
];
const names = [
  "Anes Bendaoud",
  "Smail Djerrai",
  "Hadouas Abderraouf",
  "Hichem Hireche",
  "Ithri Merouani",
  "Anas Mokhatari",
];

const Mentors = () => {
  return (
    <div className="authors-mentors">
      <h2>Mentors</h2>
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

export default Mentors;

